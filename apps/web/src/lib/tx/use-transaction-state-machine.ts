"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { emitCounter, emitTiming } from "@/src/lib/metrics/emit";

export type TxStatus = "idle" | "awaiting_wallet" | "submitted" | "pending" | "confirmed" | "failed";

export type TxMachineState = {
  status: TxStatus;
  txHash?: `0x${string}`;
  error?: string;
  confirmations?: number;
  startedAt?: number;
  submittedAt?: number;
  confirmedAt?: number;
  failedAt?: number;
};

export type UseTransactionStateMachineOptions = {
  onSuccess?: (hash: `0x${string}`) => void;
  onError?: (error: string) => void;
};

export type UseTransactionStateMachineResult = {
  state: TxMachineState;
  start: () => void;
  submit: (hash: `0x${string}`) => void;
  pending: () => void;
  confirm: (params?: { confirmations?: number }) => void;
  fail: (error: string) => void;
  reset: () => void;
};

export function useTransactionStateMachine(
  options: UseTransactionStateMachineOptions = {},
): UseTransactionStateMachineResult {
  const { onSuccess, onError } = options;
  const stateRef = useRef<TxMachineState>({ status: "idle" });
  const [state, setState] = useState<TxMachineState>(stateRef.current);

  const applyState = useCallback((next: TxMachineState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  const start = useCallback(() => {
    applyState({ status: "awaiting_wallet", startedAt: Date.now() });
  }, [applyState]);

  const submit = useCallback((txHash: `0x${string}`) => {
    const prev = stateRef.current;
    applyState({
      status: "submitted",
      txHash,
      startedAt: prev.startedAt,
      submittedAt: Date.now(),
    });
  }, [applyState]);

  const pending = useCallback(() => {
    const prev = stateRef.current;
    if (!prev.txHash) {
      return;
    }

    applyState({
      status: "pending",
      txHash: prev.txHash,
      startedAt: prev.startedAt,
      submittedAt: prev.submittedAt,
    });
  }, [applyState]);

  const confirm = useCallback(
    (params?: { confirmations?: number }) => {
      const prev = stateRef.current;
      if (!prev.txHash) {
        return;
      }

      applyState({
        status: "confirmed",
        txHash: prev.txHash,
        confirmations: params?.confirmations ?? 1,
        startedAt: prev.startedAt,
        submittedAt: prev.submittedAt,
        confirmedAt: Date.now(),
      });

      if (prev.submittedAt) {
        emitTiming("tx.confirmation.ms", Date.now() - prev.submittedAt, {
          status: "confirmed",
        });
      }

      onSuccess?.(prev.txHash);
    },
    [applyState, onSuccess],
  );

  const fail = useCallback(
    (error: string) => {
      const prev = stateRef.current;

      applyState({
        status: "failed",
        txHash: prev.txHash,
        error,
        startedAt: prev.startedAt,
        submittedAt: prev.submittedAt,
        failedAt: Date.now(),
      });

      emitCounter("client.error.count", {
        operation: "transaction",
        status: "failed",
      });

      onError?.(error);
    },
    [applyState, onError],
  );

  const reset = useCallback(() => {
    applyState({ status: "idle" });
  }, [applyState]);

  return useMemo(
    () => ({ state, start, submit, pending, confirm, fail, reset }),
    [confirm, fail, pending, reset, start, state, submit],
  );
}
