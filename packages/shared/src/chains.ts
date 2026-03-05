export type ChainKey = "baseSepolia" | "baseMainnet" | "ethSepolia";

export type ChainConfig = {
  key: ChainKey;
  id: number;
  name: string;
  rpcEnvVar: string;
  blockExplorerUrl: string;
  testnet: boolean;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
};

export const CHAINS: Record<ChainKey, ChainConfig> = {
  baseSepolia: {
    key: "baseSepolia",
    id: 84532,
    name: "Base Sepolia",
    rpcEnvVar: "NEXT_PUBLIC_RPC_URL",
    blockExplorerUrl: "https://sepolia.basescan.org",
    testnet: true,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  },
  baseMainnet: {
    key: "baseMainnet",
    id: 8453,
    name: "Base",
    rpcEnvVar: "NEXT_PUBLIC_RPC_URL",
    blockExplorerUrl: "https://basescan.org",
    testnet: false,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  },
  ethSepolia: {
    key: "ethSepolia",
    id: 11155111,
    name: "Ethereum Sepolia",
    rpcEnvVar: "NEXT_PUBLIC_RPC_URL",
    blockExplorerUrl: "https://sepolia.etherscan.io",
    testnet: true,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  },
};

export const SUPPORTED_CHAIN_IDS = Object.values(CHAINS).map((chain) => chain.id);
