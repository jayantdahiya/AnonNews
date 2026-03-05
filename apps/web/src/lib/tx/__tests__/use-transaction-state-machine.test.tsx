import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useTransactionStateMachine } from "../use-transaction-state-machine";

describe("useTransactionStateMachine", () => {
  it("tracks metadata across tx lifecycle", () => {
    const onSuccess = vi.fn();
    const txHash = "0x1234" as `0x${string}`;

    const { result } = renderHook(() => useTransactionStateMachine({ onSuccess }));

    expect(result.current.state).toEqual({ status: "idle" });

    act(() => {
      result.current.start();
    });
    expect(result.current.state.status).toBe("awaiting_wallet");
    expect(result.current.state.startedAt).toEqual(expect.any(Number));

    act(() => {
      result.current.submit(txHash);
    });
    expect(result.current.state.status).toBe("submitted");
    expect(result.current.state.txHash).toBe(txHash);
    expect(result.current.state.submittedAt).toEqual(expect.any(Number));

    act(() => {
      result.current.pending();
    });
    expect(result.current.state.status).toBe("pending");

    act(() => {
      result.current.confirm({ confirmations: 2 });
    });
    expect(result.current.state.status).toBe("confirmed");
    expect(result.current.state.confirmations).toBe(2);
    expect(result.current.state.confirmedAt).toEqual(expect.any(Number));
    expect(onSuccess).toHaveBeenCalledWith(txHash);
  });

  it("captures failure metadata", () => {
    const onError = vi.fn();
    const txHash = "0xabcd" as `0x${string}`;

    const { result } = renderHook(() => useTransactionStateMachine({ onError }));

    act(() => {
      result.current.start();
      result.current.submit(txHash);
      result.current.fail("reverted");
    });

    expect(result.current.state.status).toBe("failed");
    expect(result.current.state.error).toBe("reverted");
    expect(result.current.state.txHash).toBe(txHash);
    expect(result.current.state.failedAt).toEqual(expect.any(Number));
    expect(onError).toHaveBeenCalledWith("reverted");
  });
});
