"use client";

import { useToast } from "@/components/ui/toast";
import {
    getTxStateLabel,
    getTxStateVariant,
} from "@/src/lib/tx/state-machine";
import {
    useTransactionStateMachine,
    type TxMachineState,
    type UseTransactionStateMachineResult,
} from "@/src/lib/tx/use-transaction-state-machine";

type UseTxMachineOptions = {
    onSuccess?: () => void;
    onError?: (error: string) => void;
};

export function useTxMachine({ onSuccess, onError }: UseTxMachineOptions = {}) {
    const { toast } = useToast();

    const tx = useTransactionStateMachine({
        onSuccess: () => {
            toast({ title: "Transaction confirmed", description: "Your transaction has been confirmed on-chain." });
            onSuccess?.();
        },
        onError: (error) => {
            toast({ title: "Transaction failed", description: error.slice(0, 120) });
            onError?.(error);
        },
    });

    return tx;
}

export { getTxStateLabel, getTxStateVariant };
export type { TxMachineState as TxStateMachine, UseTransactionStateMachineResult };
