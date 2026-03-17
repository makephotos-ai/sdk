import type { ApiErrorDetail } from "./types";
// @ts-ignore -- resolved by tsup alias at build time
import { API_ERROR_CODES } from "@platform/api-constants";

type ErrorCodeKey = keyof typeof API_ERROR_CODES;

export class MakePhotosError extends Error {
  public readonly code: string;
  public readonly status: number;
  public readonly details?: Record<string, unknown>;

  constructor(message: string, code: string, status: number, details?: Record<string, unknown>) {
    super(message);
    this.name = "MakePhotosError";
    this.code = code;
    this.status = status;
    this.details = details;
  }

  static fromResponse(body: { error: ApiErrorDetail }, status: number): MakePhotosError {
    const { code, message, details } = body.error;
    return new MakePhotosError(message, code, status, details);
  }
}

const authCodes = API_ERROR_CODES as Record<string, { status: number; description: string }>;

export class AuthenticationError extends MakePhotosError {
  constructor(message: string, code: string = "invalid_api_key") {
    super(message, code, authCodes[code]?.status ?? 401);
    this.name = "AuthenticationError";
  }
}

export class InsufficientCreditsError extends MakePhotosError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(
      message,
      "insufficient_credits",
      authCodes.insufficient_credits?.status ?? 402,
      details,
    );
    this.name = "InsufficientCreditsError";
  }
}

export { API_ERROR_CODES };
