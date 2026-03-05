import { describe, expect, it } from "vitest";

import { txReducer, getTxStateLabel, getTxStateVariant } from "../state-machine";

describe("txReducer", () => {
    describe("idle state", () => {
        it("transitions to awaiting_wallet on START", () => {
            const result = txReducer({ status: "idle" }, { type: "START" });
            expect(result).toEqual({ status: "awaiting_wallet" });
        });

        it("transitions to submitted on SUBMIT", () => {
            const txHash = "0x1234" as `0x${string}`;
            const result = txReducer({ status: "idle" }, { type: "SUBMIT", txHash });
            expect(result).toEqual({ status: "submitted", txHash });
        });

        it("stays idle on other actions", () => {
            const result = txReducer({ status: "idle" }, { type: "PENDING" });
            expect(result).toEqual({ status: "idle" });
        });
    });

    describe("awaiting_wallet state", () => {
        it("transitions to submitted on SUBMIT", () => {
            const txHash = "0xabcd" as `0x${string}`;
            const result = txReducer({ status: "awaiting_wallet" }, { type: "SUBMIT", txHash });
            expect(result).toEqual({ status: "submitted", txHash });
        });

        it("transitions to failed on FAIL", () => {
            const result = txReducer({ status: "awaiting_wallet" }, { type: "FAIL", error: "User rejected" });
            expect(result.status).toBe("failed");
            expect((result as { error: string }).error).toBe("User rejected");
        });

        it("transitions to idle on RESET", () => {
            const result = txReducer({ status: "awaiting_wallet" }, { type: "RESET" });
            expect(result).toEqual({ status: "idle" });
        });
    });

    describe("submitted state", () => {
        it("transitions to pending on PENDING", () => {
            const txHash = "0x5678" as `0x${string}`;
            const result = txReducer({ status: "submitted", txHash }, { type: "PENDING" });
            expect(result).toEqual({ status: "pending", txHash });
        });

        it("transitions to failed on FAIL", () => {
            const txHash = "0x5678" as `0x${string}`;
            const result = txReducer({ status: "submitted", txHash }, { type: "FAIL", error: "TX failed" });
            expect(result).toEqual({ status: "failed", txHash, error: "TX failed" });
        });

        it("transitions to idle on RESET", () => {
            const txHash = "0x5678" as `0x${string}`;
            const result = txReducer({ status: "submitted", txHash }, { type: "RESET" });
            expect(result).toEqual({ status: "idle" });
        });
    });

    describe("pending state", () => {
        it("transitions to confirmed on CONFIRM", () => {
            const txHash = "0x9abc" as `0x${string}`;
            const result = txReducer({ status: "pending", txHash }, { type: "CONFIRM" });
            expect(result).toEqual({ status: "confirmed", txHash });
        });

        it("transitions to failed on FAIL", () => {
            const txHash = "0x9abc" as `0x${string}`;
            const result = txReducer({ status: "pending", txHash }, { type: "FAIL", error: "Reverted" });
            expect(result).toEqual({ status: "failed", txHash, error: "Reverted" });
        });

        it("transitions to idle on RESET", () => {
            const txHash = "0x9abc" as `0x${string}`;
            const result = txReducer({ status: "pending", txHash }, { type: "RESET" });
            expect(result).toEqual({ status: "idle" });
        });
    });

    describe("confirmed state", () => {
        it("stays confirmed on PENDING", () => {
            const txHash = "0xdef0" as `0x${string}`;
            const result = txReducer({ status: "confirmed", txHash }, { type: "PENDING" });
            expect(result).toEqual({ status: "confirmed", txHash });
        });

        it("transitions to idle on RESET", () => {
            const txHash = "0xdef0" as `0x${string}`;
            const result = txReducer({ status: "confirmed", txHash }, { type: "RESET" });
            expect(result).toEqual({ status: "idle" });
        });
    });

    describe("failed state", () => {
        it("stays failed on PENDING", () => {
            const txHash = "0x1122" as `0x${string}`;
            const result = txReducer({ status: "failed", txHash, error: "Error" }, { type: "PENDING" });
            expect(result).toEqual({ status: "failed", txHash, error: "Error" });
        });

        it("transitions to idle on RESET", () => {
            const txHash = "0x1122" as `0x${string}`;
            const result = txReducer({ status: "failed", txHash, error: "Error" }, { type: "RESET" });
            expect(result).toEqual({ status: "idle" });
        });
    });
});

describe("getTxStateLabel", () => {
    it("returns correct labels for each state", () => {
        expect(getTxStateLabel({ status: "idle" })).toBe("Ready");
        expect(getTxStateLabel({ status: "awaiting_wallet" })).toBe("Confirm in wallet...");
        expect(getTxStateLabel({ status: "submitted", txHash: "0x0" as `0x${string}` })).toBe("Transaction submitted");
        expect(getTxStateLabel({ status: "pending", txHash: "0x0" as `0x${string}` })).toBe("Confirming...");
        expect(getTxStateLabel({ status: "confirmed", txHash: "0x0" as `0x${string}` })).toBe("Confirmed");
        expect(getTxStateLabel({ status: "failed", txHash: "0x0" as `0x${string}`, error: "err" })).toBe("Failed");
    });
});

describe("getTxStateVariant", () => {
    it("returns correct variants for each state", () => {
        expect(getTxStateVariant({ status: "idle" })).toBe("default");
        expect(getTxStateVariant({ status: "awaiting_wallet" })).toBe("pending");
        expect(getTxStateVariant({ status: "submitted", txHash: "0x0" as `0x${string}` })).toBe("pending");
        expect(getTxStateVariant({ status: "pending", txHash: "0x0" as `0x${string}` })).toBe("pending");
        expect(getTxStateVariant({ status: "confirmed", txHash: "0x0" as `0x${string}` })).toBe("success");
        expect(getTxStateVariant({ status: "failed", txHash: "0x0" as `0x${string}`, error: "err" })).toBe("destructive");
    });
});
