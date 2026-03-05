import React from "react";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CreatePostForm } from "@/src/components/post/create-post-form";
import { submitPost } from "@/src/lib/news/write-service";
import { renderWithProviders } from "@/src/test/render";
import { mockCreateObjectURL, mockRouterPush } from "@/src/test/setup";
import { useWalletClient, useWaitForTransactionReceipt } from "wagmi";

vi.mock("wagmi", () => ({
  useWalletClient: vi.fn(),
  useWaitForTransactionReceipt: vi.fn(),
}));

vi.mock("@/src/lib/news/write-service", () => ({
  submitPost: vi.fn(),
}));

const useWalletClientMock = vi.mocked(useWalletClient);
const useWaitForTransactionReceiptMock = vi.mocked(useWaitForTransactionReceipt);
const submitPostMock = vi.mocked(submitPost);

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/headline/i), "Breaking: test coverage is landing");
  await user.type(screen.getByRole("textbox", { name: /^content/i }), "This content is deliberately long enough to satisfy validation requirements.");
  await user.click(screen.getByRole("checkbox"));
}

describe("CreatePostForm", () => {
  beforeEach(() => {
    useWalletClientMock.mockReset();
    useWaitForTransactionReceiptMock.mockReset();
    submitPostMock.mockReset();
    mockRouterPush.mockReset();
    mockCreateObjectURL.mockClear();

    useWaitForTransactionReceiptMock.mockReturnValue({
      isLoading: false,
    } as unknown as ReturnType<typeof useWaitForTransactionReceipt>);
  });

  it("shows validation errors for invalid input", async () => {
    useWalletClientMock.mockReturnValue({ data: undefined } as unknown as ReturnType<typeof useWalletClient>);
    const user = userEvent.setup();

    renderWithProviders(<CreatePostForm />);

    await user.click(screen.getByRole("button", { name: /publish to blockchain/i }));

    expect(screen.getByText("Headline must be at least 5 characters")).toBeInTheDocument();
    expect(screen.getByText("Body must be at least 20 characters")).toBeInTheDocument();
  });

  it("skips submit when disconnected", async () => {
    useWalletClientMock.mockReturnValue({ data: undefined } as unknown as ReturnType<typeof useWalletClient>);
    const user = userEvent.setup();

    renderWithProviders(<CreatePostForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /publish to blockchain/i }));

    expect(submitPostMock).not.toHaveBeenCalled();
  });

  it("submits successfully and routes to /news", async () => {
    const account = "0x1234567890abcdef1234567890abcdef12345678";
    const txHash = "0xabcd" as `0x${string}`;
    const walletClient = {
      getAddresses: vi.fn().mockResolvedValue([account]),
    };
    useWalletClientMock.mockReturnValue({ data: walletClient } as unknown as ReturnType<typeof useWalletClient>);
    useWaitForTransactionReceiptMock.mockReturnValue({
      isLoading: false,
      isSuccess: true,
      isError: false,
      data: { confirmations: 1 },
      error: undefined,
    } as unknown as ReturnType<typeof useWaitForTransactionReceipt>);
    submitPostMock.mockResolvedValue(txHash);
    const user = userEvent.setup();

    renderWithProviders(<CreatePostForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /publish to blockchain/i }));

    await waitFor(() => expect(submitPostMock).toHaveBeenCalledTimes(1));
    expect(submitPostMock).toHaveBeenCalledWith(
      expect.objectContaining({
        headline: "Breaking: test coverage is landing",
        body: "This content is deliberately long enough to satisfy validation requirements.",
        media: undefined,
        walletClient,
        account,
      }),
    );
    expect(mockRouterPush).toHaveBeenCalledWith("/news");
  });

  it("does not route to /news until receipt is confirmed", async () => {
    const account = "0x1234567890abcdef1234567890abcdef12345678";
    const txHash = "0xbeef" as `0x${string}`;
    const walletClient = {
      getAddresses: vi.fn().mockResolvedValue([account]),
    };
    useWalletClientMock.mockReturnValue({ data: walletClient } as unknown as ReturnType<typeof useWalletClient>);
    useWaitForTransactionReceiptMock.mockReturnValue({
      isLoading: false,
      isSuccess: false,
      isError: false,
      data: undefined,
      error: undefined,
    } as unknown as ReturnType<typeof useWaitForTransactionReceipt>);
    submitPostMock.mockResolvedValue(txHash);
    const user = userEvent.setup();

    renderWithProviders(<CreatePostForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /publish to blockchain/i }));

    await waitFor(() => expect(submitPostMock).toHaveBeenCalledTimes(1));
    expect(mockRouterPush).not.toHaveBeenCalled();
  });

  it("surfaces submit failures and re-enables the submit button", async () => {
    const account = "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd";
    const walletClient = {
      getAddresses: vi.fn().mockResolvedValue([account]),
    };
    useWalletClientMock.mockReturnValue({ data: walletClient } as unknown as ReturnType<typeof useWalletClient>);

    const failure = "This is a very long failure message from upstream service".repeat(4);
    submitPostMock.mockRejectedValue(new Error(failure));
    const user = userEvent.setup();

    renderWithProviders(<CreatePostForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /publish to blockchain/i }));

    expect(await screen.findByText("Transaction failed")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("button", { name: /publish to blockchain/i })).toBeEnabled());
  });

  it("shows selected file name and generates preview URL on media upload", async () => {
    useWalletClientMock.mockReturnValue({ data: undefined } as unknown as ReturnType<typeof useWalletClient>);

    const { container } = renderWithProviders(<CreatePostForm />);
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["image"], "cover.png", { type: "image/png" });

    fireEvent.change(fileInput, { target: { files: [file] } });

    expect(screen.getByText("Selected: cover.png")).toBeInTheDocument();
    expect(mockCreateObjectURL).toHaveBeenCalledWith(file);
  });
});
