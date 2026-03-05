import { AppError, type ErrorCode } from "./app-error";

export type ErrorReportContext = {
  operation: string;
  route: string;
  chainId?: number;
  correlationId?: string;
  extra?: Record<string, unknown>;
};

export type ErrorReportPayload = ErrorReportContext & {
  timestamp: string;
  correlationId: string;
  error: {
    name: string;
    message: string;
    code: ErrorCode;
    retryable: boolean;
    details?: Record<string, unknown>;
  };
};

export function createCorrelationId(): string {
  return `corr_${Date.now().toString(36)}_${Math.floor(Math.random() * 1_000_000).toString(36)}`;
}

function normalizeError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    return new AppError("UNKNOWN", error.message, { cause: error });
  }

  return new AppError("UNKNOWN", String(error));
}

export function reportError(error: unknown, context: ErrorReportContext): ErrorReportPayload {
  const normalized = normalizeError(error);
  const payload: ErrorReportPayload = {
    ...context,
    correlationId: context.correlationId ?? createCorrelationId(),
    timestamp: new Date().toISOString(),
    error: {
      name: normalized.name,
      message: normalized.message,
      code: normalized.code,
      retryable: normalized.retryable,
      details: normalized.details,
    },
  };

  console.error("[error]", payload);
  return payload;
}

export { AppError };
