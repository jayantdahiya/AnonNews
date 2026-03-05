import { http, createConfig } from "wagmi";
import { baseSepolia, base, sepolia } from "wagmi/chains";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";

// Re-exported from here so all Web3 code imports from one place.
export { baseSepolia, base, sepolia };

/**
 * wagmi config – shared by the WalletConnect modal and all hook calls.
 * NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is required for WalletConnect v2.
 */
export const wagmiConfig = getDefaultConfig({
    appName: "AnonNews",
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "dummy-project-id",
    chains: [sepolia, baseSepolia, base],
    transports: {
        [sepolia.id]: http(process.env.NEXT_PUBLIC_RPC_URL ?? ""),
        [baseSepolia.id]: http(process.env.NEXT_PUBLIC_RPC_URL ?? ""),
        [base.id]: http(process.env.NEXT_PUBLIC_RPC_URL ?? ""),
    },
    ssr: false,
});
