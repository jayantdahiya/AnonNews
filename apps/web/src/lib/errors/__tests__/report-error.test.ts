import { describe, expect, it, vi } from "vitest";

import { AppError, reportError } from "../report-error";

describe("reportError", () => {
  it("returns structured payload with correlation id", () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(1_700_000_000_000);
    const random = vi.spyOn(Math, "random").mockReturnValue(0.5);

    const payload = reportError(new AppError("RPC_UNAVAILABLE", "rpc down"), {
      operation: "fetchAllNews",
      route: "/news",
      chainId: 84532,
    });

    expect(payload.operation).toBe("fetchAllNews");
    expect(payload.route).toBe("/news");
    expect(payload.chainId).toBe(84532);
    expect(payload.error.code).toBe("RPC_UNAVAILABLE");
    expect(payload.correlationId).toEqual(expect.stringMatching(/^corr_/));

    now.mockRestore();
    random.mockRestore();
  });

  it("normalizes unknown errors", () => {
    const payload = reportError("plain string error", {
      operation: "uploadMetadata",
      route: "/post",
    });

    expect(payload.error.message).toBe("plain string error");
    expect(payload.error.code).toBe("UNKNOWN");
  });
});
