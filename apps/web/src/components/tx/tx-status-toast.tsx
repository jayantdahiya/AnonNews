"use client";

import { useReducer } from "react";
import { useToast } from "@/components/ui/toast";
import {
    type TxStateMachine,
    type TxAction,
    txReducer,
    getTxStateLabel,
    getTxStateVariant,
} from "@/src/lib/tx/state-machine";

type UseTxMachineOptions = {
    onSuccess?: () => void;
    onError?: (error: string) => void;
};

export function useTxMachine({ onSuccess, onError }: UseTxMachineOptions = {}) {
    const [state, dispatch] = useReducer(txReducer, { status: "idle" });
    const { toast } = useToast();

    const start = () => {
        dispatch({ type: "START" });
    };

    const submit = (txHash: `0x${string}`) => {
        dispatch({ type: "SUBMIT", txHash });
    };

    const pending = () => {
        dispatch({ type: "PENDING" });
    };

    const confirm = () => {
        dispatch({ type: "CONFIRM" });
        toast({ title: "Transaction confirmed", description: "Your transaction has been confirmed on-chain." });
        onSuccess?.();
    };

    const fail = (error: string) => {
        dispatch({ type: "FAIL", error });
        toast({ title: "Transaction failed", description: error.slice(0, 120) });
        onError?.(error);
    };

    const reset = () => {
        dispatch({ type: "RESET" });
    };

    return {
        state,
        start,
        submit,
        pending,
        confirm,
        fail,
        reset,
    };
}

export { getTxStateLabel, getTxStateVariant };
export type { TxStateMachine, TxAction };
