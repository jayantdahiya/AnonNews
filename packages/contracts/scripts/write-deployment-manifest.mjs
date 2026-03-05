import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const chainArg = process.argv[2];
const contractName = process.argv[3] ?? "AnonNews";

const CHAIN_CONFIG = {
  "base-sepolia": {
    chainId: 84532,
    rpcAlias: "baseSepolia",
    outputDir: "base-sepolia",
  },
  "base-mainnet": {
    chainId: 8453,
    rpcAlias: "base",
    outputDir: "base-mainnet",
  },
  "eth-sepolia": {
    chainId: 11155111,
    rpcAlias: "ethSepolia",
    outputDir: "eth-sepolia",
  },
};

function toIso(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    // Foundry timestamps are seconds.
    return new Date(value * 1000).toISOString();
  }

  if (typeof value === "string") {
    const num = Number(value);
    if (Number.isFinite(num) && num > 0) {
      return new Date(num * 1000).toISOString();
    }

    const parsed = Date.parse(value);
    if (!Number.isNaN(parsed)) {
      return new Date(parsed).toISOString();
    }
  }

  return new Date().toISOString();
}

function main() {
  const chain = CHAIN_CONFIG[chainArg];
  if (!chain) {
    console.error(
      `[manifest] Unsupported chain key "${chainArg}". Use one of: ${Object.keys(CHAIN_CONFIG).join(", ")}`,
    );
    process.exit(1);
  }

  const contractsRoot = path.resolve(__dirname, "..");
  const broadcastPath = path.join(
    contractsRoot,
    "broadcast",
    "Deploy.s.sol",
    String(chain.chainId),
    "run-latest.json",
  );

  if (!fs.existsSync(broadcastPath)) {
    console.error(`[manifest] Missing broadcast file: ${broadcastPath}`);
    console.error(
      `[manifest] Run deployment first, e.g. pnpm deploy:${chain.outputDir === "base-sepolia" ? "base-sepolia" : "base"}`,
    );
    process.exit(1);
  }

  const broadcast = JSON.parse(fs.readFileSync(broadcastPath, "utf8"));
  const transactions = Array.isArray(broadcast.transactions) ? broadcast.transactions : [];
  const deploymentTx = transactions.find(
    (tx) => tx.transactionType === "CREATE" && tx.contractName === contractName,
  );

  if (!deploymentTx) {
    console.error(`[manifest] No CREATE transaction found for contract "${contractName}" in ${broadcastPath}`);
    process.exit(1);
  }

  const manifest = {
    contractName,
    address: deploymentTx.contractAddress ?? null,
    chainId: chain.chainId,
    txHash: deploymentTx.hash ?? null,
    deployer: deploymentTx.from ?? broadcast?.returns?.deployer ?? null,
    deployedAt: toIso(deploymentTx.timestamp ?? broadcast.timestamp),
    rpcAlias: chain.rpcAlias,
    verified: Boolean(deploymentTx.verified),
  };

  const outputDir = path.join(contractsRoot, "deployments", chain.outputDir);
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, `${contractName}.json`);
  fs.writeFileSync(outputPath, `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(`[manifest] Wrote ${outputPath}`);
}

main();
