import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TxStatusBadge } from "@/src/components/tx/tx-status-badge";
import { renderWithProviders } from "@/src/test/render";

describe("TxStatusBadge", () => {
    it("renders idle state with default variant", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "idle" }} />);
        expect(screen.getByText("Ready")).toBeInTheDocument();
    });

    it("renders awaiting_wallet state with pending variant", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "awaiting_wallet" }} />);
        expect(screen.getByText("Confirm in wallet...")).toBeInTheDocument();
    });

    it("renders submitted state with pending variant", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "submitted", txHash: "0x1234" as `0x${string}` }} />);
        expect(screen.getByText("Transaction submitted")).toBeInTheDocument();
    });

    it("renders pending state with pending variant", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "pending", txHash: "0x1234" as `0x${string}` }} />);
        expect(screen.getByText("Confirming...")).toBeInTheDocument();
    });

    it("renders confirmed state with success variant", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "confirmed", txHash: "0x1234" as `0x${string}` }} />);
        expect(screen.getByText("Confirmed")).toBeInTheDocument();
    });

    it("renders failed state with destructive variant", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "failed", txHash: "0x1234" as `0x${string}`, error: "Error" }} />);
        expect(screen.getByText("Failed")).toBeInTheDocument();
    });

    it("applies custom className", () => {
        renderWithProviders(<TxStatusBadge state={{ status: "idle" }} className="custom-class" />);
        const badge = screen.getByText("Ready");
        expect(badge).toHaveClass("custom-class");
    });
});
