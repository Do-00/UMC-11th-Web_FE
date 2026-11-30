import { isHTTPError } from "ky";
import type { ApiResponse } from "../api/types";

function isApiErrorBody(data: unknown): data is Pick<ApiResponse<unknown>, "code" | "message"> {
  if (typeof data !== "object" || data === null) return false;
  const body = data as Record<string, unknown>;
  return typeof body.code === "string" && typeof body.message === "string";
}

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (isHTTPError(error) && isApiErrorBody(error.data)) {
    return error.data.message;
  }

  return fallback;
}