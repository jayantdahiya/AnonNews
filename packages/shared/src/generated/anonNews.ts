import anonNewsAbiJson from "../abi/AnonNews.json";
import { CONTRACTS } from "../contracts";

export const anonNewsAbi = anonNewsAbiJson as readonly unknown[];

export type AnonNewsAbi = typeof anonNewsAbi;

export const anonNewsContract = {
  abi: anonNewsAbi,
  addresses: CONTRACTS.anonNews.addresses,
} as const;
