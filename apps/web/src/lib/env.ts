import "server-only";

type ParsedEnv = {
  NEXT_PUBLIC_APP_URL: string;
  NEXT_PUBLIC_CHAIN_ID: number;
  NEXT_PUBLIC_RPC_URL: string;
  NEXT_PUBLIC_CONTRACT_ADDRESS: `0x${string}`;
  NEXT_PUBLIC_ALCHEMY_API_KEY: string;
  NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID: string;
  INFURA_PROJECT_ID: string;
  INFURA_PROJECT_SECRET: string;
};

function required(value: string | undefined, key: string): string {
  if (!value || value.trim().length === 0) {
    throw new Error(`[env] Missing required variable: ${key}`);
  }

  return value;
}

function parseUrl(value: string, key: string): string {
  try {
    const parsed = new URL(value);
    return parsed.toString();
  } catch {
    throw new Error(`[env] ${key} must be a valid URL`);
  }
}

function parseChainId(value: string): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("[env] NEXT_PUBLIC_CHAIN_ID must be a positive integer");
  }

  return id;
}

function parseAddress(value: string): `0x${string}` {
  if (!/^0x[a-fA-F0-9]{40}$/.test(value)) {
    throw new Error("[env] NEXT_PUBLIC_CONTRACT_ADDRESS must be a valid 0x address");
  }

  return value as `0x${string}`;
}

function parseEnv(): ParsedEnv {
  const appUrl = parseUrl(required(process.env.NEXT_PUBLIC_APP_URL, "NEXT_PUBLIC_APP_URL"), "NEXT_PUBLIC_APP_URL");
  const chainId = parseChainId(required(process.env.NEXT_PUBLIC_CHAIN_ID, "NEXT_PUBLIC_CHAIN_ID"));
  const rpcUrl = parseUrl(required(process.env.NEXT_PUBLIC_RPC_URL, "NEXT_PUBLIC_RPC_URL"), "NEXT_PUBLIC_RPC_URL");
  const contractAddress = parseAddress(
    required(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS, "NEXT_PUBLIC_CONTRACT_ADDRESS"),
  );

  return {
    NEXT_PUBLIC_APP_URL: appUrl,
    NEXT_PUBLIC_CHAIN_ID: chainId,
    NEXT_PUBLIC_RPC_URL: rpcUrl,
    NEXT_PUBLIC_CONTRACT_ADDRESS: contractAddress,
    NEXT_PUBLIC_ALCHEMY_API_KEY: required(process.env.NEXT_PUBLIC_ALCHEMY_API_KEY, "NEXT_PUBLIC_ALCHEMY_API_KEY"),
    NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID: required(
      process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID,
      "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID",
    ),
    INFURA_PROJECT_ID: required(process.env.INFURA_PROJECT_ID, "INFURA_PROJECT_ID"),
    INFURA_PROJECT_SECRET: required(process.env.INFURA_PROJECT_SECRET, "INFURA_PROJECT_SECRET"),
  };
}

export const env = parseEnv();
