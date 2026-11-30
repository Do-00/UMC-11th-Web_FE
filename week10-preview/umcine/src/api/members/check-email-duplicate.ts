import { apiClient } from "../api-client";
import type { ApiResponse } from "../types";

export interface CheckEmailDuplicateResponse {
  available: boolean;
}

export async function checkEmailDuplicate(email: string): Promise<CheckEmailDuplicateResponse> {
  const response = await apiClient
    .get(`members/email/${encodeURIComponent(email)}`)
    .json<ApiResponse<CheckEmailDuplicateResponse>>();
  return response.result;
}