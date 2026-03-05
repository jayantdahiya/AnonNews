import React from "react";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { VoteButton } from "@/src/components/vote/vote-button";
import { renderWithProviders } from "@/src/test/render";
import { useAccount, useWaitForTransactionReceipt, useWriteContract } from "wagmi";

vi.mock("wagmi", () => ({
  useAccount: vi.fn(),
  useWriteContract: vi.fn(),
  useWaitForTransactionReceipt: vi.fn(),
}));

const useAccountMock = vi.mocked(useAccount);
const useWriteContractMock = vi.mocked(useWriteContract);
const useWaitForTransactionReceiptMock = vi.mocked(useWaitForTransactionReceipt);

describe("VoteButton", () => {
  beforeEach(() => {
    useAccountMock.mockReset();
    useWriteContractMock.mockReset();
    useWaitForTransactionReceiptMock.mockReset();

    useAccountMock.mockReturnValue({ address: undefined } as unknown as ReturnType<typeof useAccount>);
    useWriteContractMock.mockReturnValue({
      writeContract: vi.fn(),
      data: undefined,
      isPending: false,
      error: undefined,
    } as unknown as ReturnType<typeof useWriteContract>);
    useWaitForTransactionReceiptMock.mockReturnValue({
      isLoading: false,
    } as unknown as ReturnType<typeof useWaitForTransactionReceipt>);
  });

  it("shows disconnected state and keeps action disabled", async () => {
    const writeContract = vi.fn();
    useWriteContractMock.mockReturnValue({
      writeContract,
      data: undefined,
      isPending: false,
      error: undefined,
    } as unknown as ReturnType<typeof useWriteContract>);
    const user = userEvent.setup();

    renderWithProviders(
      <VoteButton
        postId={1}
        postAuthor="0x1111111111111111111111111111111111111111"
        currentVotes={2}
      />,
    );

    const button = screen.getByRole("button", { name: /vote for post 1/i });
    expect(button).toHaveTextContent("Connect to vote");
    expect(button).toBeDisabled();
    await user.click(button);
    expect(writeContract).not.toHaveBeenCalled();
  });

  it("shows own-post guard state", () => {
    useAccountMock.mockReturnValue({
      address: "0xABCDEFabcdefABCDEFabcdefABCDEFabcdefABCD",
    } as unknown as ReturnType<typeof useAccount>);

    renderWithProviders(
      <VoteButton
        postId={2}
        postAuthor="0xabcdefABCDEFabcdefABCDEFabcdefabcdefabcd"
        currentVotes={10}
      />,
    );

    const button = screen.getByRole("button", { name: /vote for post 2/i });
    expect(button).toHaveTextContent("Your post");
    expect(button).toBeDisabled();
  });

  it("applies optimistic vote count immediately on click", async () => {
    const writeContract = vi.fn();
    useAccountMock.mockReturnValue({
      address: "0x2222222222222222222222222222222222222222",
    } as unknown as ReturnType<typeof useAccount>);
    useWriteContractMock.mockReturnValue({
      writeContract,
      data: undefined,
      isPending: false,
      error: undefined,
    } as unknown as ReturnType<typeof useWriteContract>);
    const user = userEvent.setup();

    renderWithProviders(
      <VoteButton
        postId={3}
        postAuthor="0x3333333333333333333333333333333333333333"
        currentVotes={4}
      />,
    );

    await user.click(screen.getByRole("button", { name: /vote for post 3/i }));

    expect(writeContract).toHaveBeenCalledTimes(1);
    expect(screen.getByText("5 votes")).toBeInTheDocument();
  });

  it("marks voted when transaction is submitted", async () => {
    const onVoteSuccess = vi.fn();
    const writeContract = vi.fn();
    useAccountMock.mockReturnValue({
      address: "0x4444444444444444444444444444444444444444",
    } as unknown as ReturnType<typeof useAccount>);
    useWriteContractMock.mockReturnValue({
      writeContract,
      data: "0xabc" as `0x${string}`,
      isPending: false,
      error: undefined,
    } as unknown as ReturnType<typeof useWriteContract>);
    useWaitForTransactionReceiptMock.mockReturnValue({
      isLoading: false,
      isSuccess: false,
      isError: false,
      error: undefined,
    } as unknown as ReturnType<typeof useWaitForTransactionReceipt>);
    const user = userEvent.setup();

    renderWithProviders(
      <VoteButton
        postId={4}
        postAuthor="0x5555555555555555555555555555555555555555"
        currentVotes={6}
        onVoteSuccess={onVoteSuccess}
      />,
    );

    await user.click(screen.getByRole("button", { name: /vote for post 4/i }));

    expect(writeContract).toHaveBeenCalled();
    expect(onVoteSuccess).not.toHaveBeenCalled();
  });

  it("calls onVoteSuccess only after receipt confirmation", async () => {
    const onVoteSuccess = vi.fn();
    let currentTxHash: `0x${string}` | undefined;
    const writeContract = vi.fn(() => {
      currentTxHash = "0xabc" as `0x${string}`;
    });
    useAccountMock.mockReturnValue({
      address: "0x4444444444444444444444444444444444444444",
    } as unknown as ReturnType<typeof useAccount>);
    useWriteContractMock.mockImplementation(
      () =>
        ({
          writeContract,
          data: currentTxHash,
          isPending: false,
          error: undefined,
        }) as unknown as ReturnType<typeof useWriteContract>,
    );
    useWaitForTransactionReceiptMock.mockReturnValue({
      isLoading: false,
      isSuccess: true,
      isError: false,
      data: { confirmations: 1 },
      error: undefined,
    } as unknown as ReturnType<typeof useWaitForTransactionReceipt>);
    const user = userEvent.setup();

    renderWithProviders(
      <VoteButton
        postId={6}
        postAuthor="0x5555555555555555555555555555555555555555"
        currentVotes={6}
        onVoteSuccess={onVoteSuccess}
      />,
    );

    await user.click(screen.getByRole("button", { name: /vote for post 6/i }));

    await waitFor(() => expect(onVoteSuccess).toHaveBeenCalledWith(7));
  });

  it("shows error feedback on failure", async () => {
    const writeContract = vi.fn((_config, callbacks?: { onError?: (error: Error) => void }) => {
      callbacks?.onError?.(new Error("Vote transaction reverted unexpectedly"));
    });
    useAccountMock.mockReturnValue({
      address: "0x6666666666666666666666666666666666666666",
    } as unknown as ReturnType<typeof useAccount>);
    useWriteContractMock.mockReturnValue({
      writeContract,
      data: undefined,
      isPending: false,
      error: undefined,
    } as unknown as ReturnType<typeof useWriteContract>);
    const user = userEvent.setup();

    renderWithProviders(
      <VoteButton
        postId={5}
        postAuthor="0x7777777777777777777777777777777777777777"
        currentVotes={8}
      />,
    );

    await user.click(screen.getByRole("button", { name: /vote for post 5/i }));

    await waitFor(() => expect(screen.getByText("8 votes")).toBeInTheDocument());
  });
});
