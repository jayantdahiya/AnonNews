import { describe, expect, it } from "vitest";

import {
  AppError,
  ContractCallError,
  MetadataDecodeError,
  RpcUnavailableError,
  WalletActionRejectedError,
} from "../app-error";

describe("AppError hierarchy", () => {
  it("builds RpcUnavailableError with retryable defaults", () => {
    const error = new RpcUnavailableError("rpc down", { operation: "getAllNews" });

    expect(error).toBeInstanceOf(AppError);
    expect(error.code).toBe("RPC_UNAVAILABLE");
    expect(error.retryable).toBe(true);
    expect(error.details).toEqual({ operation: "getAllNews" });
  });

  it("builds ContractCallError as non-retryable by default", () => {
    const error = new ContractCallError("execution reverted", { functionName: "voteNews" });

    expect(error.code).toBe("CONTRACT_CALL_FAILED");
    expect(error.retryable).toBe(false);
    expect(error.details).toEqual({ functionName: "voteNews" });
  });

  it("builds MetadataDecodeError and WalletActionRejectedError", () => {
    const metadataError = new MetadataDecodeError("invalid metadata", { mediaUrl: "ipfs://hash" });
    const walletError = new WalletActionRejectedError("user rejected", { route: "/post" });

    expect(metadataError.code).toBe("METADATA_DECODE_FAILED");
    expect(walletError.code).toBe("WALLET_ACTION_REJECTED");
    expect(walletError.retryable).toBe(true);
  });
});
