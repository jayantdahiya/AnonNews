import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function readArtifactJson(contractsRoot) {
  const preferred = path.join(contractsRoot, "out", "AnonNews.sol", "AnonNews.json");
  const fallback = path.join(contractsRoot, "artifacts", "contracts", "AnonNews.sol", "AnonNews.json");

  if (fs.existsSync(preferred)) {
    return { source: preferred, json: JSON.parse(fs.readFileSync(preferred, "utf8")) };
  }

  if (fs.existsSync(fallback)) {
    return { source: fallback, json: JSON.parse(fs.readFileSync(fallback, "utf8")) };
  }

  console.error("[abi:export] Missing compiled artifact. Expected one of:");
  console.error(`- ${preferred}`);
  console.error(`- ${fallback}`);
  console.error("[abi:export] Run `pnpm --filter @anonnews/contracts compile` first.");
  process.exit(1);
}

function main() {
  const contractsRoot = path.resolve(__dirname, "..");
  const sharedRoot = path.resolve(contractsRoot, "..", "shared");

  const { source, json } = readArtifactJson(contractsRoot);
  const abi = json.abi;

  if (!Array.isArray(abi)) {
    console.error(`[abi:export] Invalid artifact format in ${source}: missing abi array`);
    process.exit(1);
  }

  const outputDir = path.join(sharedRoot, "src", "abi");
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, "AnonNews.json");
  fs.writeFileSync(outputPath, `${JSON.stringify(abi, null, 2)}\n`);

  console.log(`[abi:export] Exported ABI from ${source}`);
  console.log(`[abi:export] Wrote ${outputPath}`);
}

main();
