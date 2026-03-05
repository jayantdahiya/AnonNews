import type { ChainKey } from "./chains";

export type ContractKey = "anonNews";

export type ContractAddressMap = Partial<Record<ChainKey, `0x${string}`>>;

export type ContractMetadata = {
  key: ContractKey;
  displayName: string;
  addresses: ContractAddressMap;
};

export const CONTRACTS: Record<ContractKey, ContractMetadata> = {
  anonNews: {
    key: "anonNews",
    displayName: "AnonNews",
    addresses: {
      baseSepolia: "0x0000000000000000000000000000000000000000",
      baseMainnet: "0x0000000000000000000000000000000000000000",
      ethSepolia: "0xc9F8a0Ab6A35ecA39500AEDF5D79255AA3B015f7",
    },
  },
};
