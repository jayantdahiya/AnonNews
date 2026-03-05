"use client";

import { Badge } from "@/components/ui/badge";
import type { TxStateMachine } from "@/src/lib/tx/state-machine";
import { getTxStateLabel, getTxStateVariant } from "@/src/lib/tx/state-machine";

type TxStatusBadgeProps = {
    state: TxStateMachine;
    className?: string;
};

export function TxStatusBadge({ state, className }: TxStatusBadgeProps) {
    const variantMap: Record<ReturnType<typeof getTxStateVariant>, "default" | "secondary" | "destructive" | "success" | "pending"> = {
        default: "default",
        pending: "pending",
        success: "success",
        destructive: "destructive",
    };

    return (
        <Badge variant={variantMap[getTxStateVariant(state)]} className={className}>
            {getTxStateLabel(state)}
        </Badge>
    );
}
