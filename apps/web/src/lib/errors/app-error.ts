export type ErrorCode =
  | "RPC_UNAVAILABLE"
  | "CONTRACT_CALL_FAILED"
  | "METADATA_DECODE_FAILED"
  | "WALLET_ACTION_REJECTED"
  | "UNKNOWN";

export type ErrorDetails = Record<string, unknown>;

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly retryable: boolean;
  public readonly details?: ErrorDetails;
  public override readonly cause?: unknown;

  public constructor(
    code: ErrorCode,
    message: string,
    options: {
      retryable?: boolean;
      details?: ErrorDetails;
      cause?: unknown;
    } = {},
  ) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.retryable = options.retryable ?? false;
    this.details = options.details;
    this.cause = options.cause;
  }
}

export class RpcUnavailableError extends AppError {
  public constructor(message: string, details?: ErrorDetails, cause?: unknown) {
    super("RPC_UNAVAILABLE", message, { retryable: true, details, cause });
    this.name = "RpcUnavailableError";
  }
}

export class ContractCallError extends AppError {
  public constructor(message: string, details?: ErrorDetails, cause?: unknown) {
    super("CONTRACT_CALL_FAILED", message, { retryable: false, details, cause });
    this.name = "ContractCallError";
  }
}

export class MetadataDecodeError extends AppError {
  public constructor(message: string, details?: ErrorDetails, cause?: unknown) {
    super("METADATA_DECODE_FAILED", message, { retryable: false, details, cause });
    this.name = "MetadataDecodeError";
  }
}

export class WalletActionRejectedError extends AppError {
  public constructor(message: string, details?: ErrorDetails, cause?: unknown) {
    super("WALLET_ACTION_REJECTED", message, { retryable: true, details, cause });
    this.name = "WalletActionRejectedError";
  }
}
