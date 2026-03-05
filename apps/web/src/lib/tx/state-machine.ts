export type TxState =
    | { status: "idle" }
    | { status: "awaiting_wallet" }
    | { status: "submitted"; txHash: `0x${string}` }
    | { status: "pending"; txHash: `0x${string}` }
    | { status: "confirmed"; txHash: `0x${string}` }
    | { status: "failed"; txHash: `0x${string}`; error: string };

export type TxStateMachine = TxState;

export type TxAction =
    | { type: "START" }
    | { type: "SUBMIT"; txHash: `0x${string}` }
    | { type: "PENDING" }
    | { type: "CONFIRM" }
    | { type: "FAIL"; error: string }
    | { type: "RESET" };

export function txReducer(state: TxStateMachine, action: TxAction): TxStateMachine {
    switch (state.status) {
        case "idle":
            switch (action.type) {
                case "START":
                    return { status: "awaiting_wallet" };
                case "SUBMIT":
                    return { status: "submitted", txHash: action.txHash };
                default:
                    return state;
            }

        case "awaiting_wallet":
            switch (action.type) {
                case "SUBMIT":
                    return { status: "submitted", txHash: action.txHash };
                case "FAIL":
                    return { status: "failed", txHash: "0x" as `0x${string}`, error: action.error };
                case "RESET":
                    return { status: "idle" };
                default:
                    return state;
            }

        case "submitted":
            switch (action.type) {
                case "PENDING":
                    return { status: "pending", txHash: state.txHash };
                case "FAIL":
                    return { status: "failed", txHash: state.txHash, error: action.error };
                case "RESET":
                    return { status: "idle" };
                default:
                    return state;
            }

        case "pending":
            switch (action.type) {
                case "CONFIRM":
                    return { status: "confirmed", txHash: state.txHash };
                case "FAIL":
                    return { status: "failed", txHash: state.txHash, error: action.error };
                case "RESET":
                    return { status: "idle" };
                default:
                    return state;
            }

        case "confirmed":
        case "failed":
            switch (action.type) {
                case "RESET":
                    return { status: "idle" };
                default:
                    return state;
            }

        default:
            return state;
    }
}

export function getTxStateLabel(state: TxStateMachine): string {
    switch (state.status) {
        case "idle":
            return "Ready";
        case "awaiting_wallet":
            return "Confirm in wallet...";
        case "submitted":
            return "Transaction submitted";
        case "pending":
            return "Confirming...";
        case "confirmed":
            return "Confirmed";
        case "failed":
            return "Failed";
    }
}

export function getTxStateVariant(state: TxStateMachine): "default" | "pending" | "success" | "destructive" {
    switch (state.status) {
        case "idle":
            return "default";
        case "awaiting_wallet":
        case "submitted":
        case "pending":
            return "pending";
        case "confirmed":
            return "success";
        case "failed":
            return "destructive";
    }
}
