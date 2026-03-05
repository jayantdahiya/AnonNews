import { beforeEach, describe, expect, it, vi } from "vitest";
import type { WalletClient } from "viem";

import { uploadFile, uploadJson } from "@/src/lib/ipfs/client";
import { submitPost } from "@/src/lib/news/write-service";

vi.mock("@/src/lib/ipfs/client", () => ({
  uploadFile: vi.fn(),
  uploadJson: vi.fn(),
}));

const uploadFileMock = vi.mocked(uploadFile);
const uploadJsonMock = vi.mocked(uploadJson);

function makeWalletClient(writeContract: ReturnType<typeof vi.fn>): WalletClient {
  return {
    chain: { id: 84532 },
    writeContract,
  } as unknown as WalletClient;
}

describe("write-service/submitPost", () => {
  beforeEach(() => {
    uploadFileMock.mockReset();
    uploadJsonMock.mockReset();
  });

  it("uploads media and metadata before writing the contract transaction", async () => {
    const callOrder: string[] = [];
    const file = new File(["image-bytes"], "cover.png", { type: "image/png" });
    const writeContract = vi.fn(async () => {
      callOrder.push("writeContract");
      return "0xhash";
    });
    const walletClient = makeWalletClient(writeContract);

    uploadFileMock.mockImplementation(async () => {
      callOrder.push("uploadFile");
      return "ipfs://media";
    });
    uploadJsonMock.mockImplementation(async () => {
      callOrder.push("uploadJson");
      return "ipfs://metadata";
    });

    await submitPost({
      headline: "A headline",
      body: "A body with sufficient length for the submission flow.",
      media: file,
      walletClient,
      account: "0x1111111111111111111111111111111111111111",
    });

    expect(callOrder).toEqual(["uploadFile", "uploadJson", "writeContract"]);
    expect(uploadFileMock).toHaveBeenCalledWith(file);
    expect(uploadJsonMock).toHaveBeenCalledWith({
      headline: "A headline",
      body: "A body with sufficient length for the submission flow.",
      media: "ipfs://media",
    });
    expect(writeContract).toHaveBeenCalledWith(
      expect.objectContaining({
        functionName: "postNews",
        args: ["ipfs://metadata"],
        account: "0x1111111111111111111111111111111111111111",
      }),
    );
  });

  it("skips media upload when no media is provided", async () => {
    const writeContract = vi.fn(async () => "0xhash");
    const walletClient = makeWalletClient(writeContract);
    uploadJsonMock.mockResolvedValue("ipfs://metadata");

    await submitPost({
      headline: "No media headline",
      body: "No media body with enough content to pass.",
      walletClient,
      account: "0x2222222222222222222222222222222222222222",
    });

    expect(uploadFileMock).not.toHaveBeenCalled();
    expect(uploadJsonMock).toHaveBeenCalledWith({
      headline: "No media headline",
      body: "No media body with enough content to pass.",
      media: undefined,
    });
    expect(writeContract).toHaveBeenCalledTimes(1);
  });

  it("bubbles IPFS errors to caller", async () => {
    const walletClient = makeWalletClient(vi.fn());
    uploadJsonMock.mockRejectedValue(new Error("IPFS unavailable"));

    await expect(
      submitPost({
        headline: "Failure case",
        body: "Body text that triggers an error path",
        walletClient,
        account: "0x3333333333333333333333333333333333333333",
      }),
    ).rejects.toThrow("IPFS unavailable");
  });

  it("bubbles contract write errors to caller", async () => {
    const writeContract = vi.fn(async () => {
      throw new Error("Contract revert");
    });
    const walletClient = makeWalletClient(writeContract);
    uploadJsonMock.mockResolvedValue("ipfs://metadata");

    await expect(
      submitPost({
        headline: "Contract failure case",
        body: "Body text that reaches contract execution.",
        walletClient,
        account: "0x4444444444444444444444444444444444444444",
      }),
    ).rejects.toThrow("Contract revert");
  });
});
