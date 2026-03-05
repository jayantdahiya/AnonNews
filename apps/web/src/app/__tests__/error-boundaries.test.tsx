import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import AppErrorBoundary from "@/app/error";
import GlobalErrorBoundary from "@/app/global-error";

describe("Error boundary views", () => {
  it("renders route-level fallback with retry", () => {
    const reset = vi.fn();

    render(<AppErrorBoundary error={new Error("boom")} reset={reset} />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: /try again/i });
    expect(button).toBeInTheDocument();
  });

  it("renders global fallback shell", () => {
    const reset = vi.fn();

    render(<GlobalErrorBoundary error={new Error("fatal")} reset={reset} />);

    expect(screen.getByText("Application error")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /reload/i })).toBeInTheDocument();
  });
});
