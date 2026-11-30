import { apiClient } from "../api-client";
import type { ApiResponse } from "../types";

export interface CheckNicknameDuplicateResponse {
  available: boolean;
}

export async function checkNicknameDuplicate(nickname: string): Promise<CheckNicknameDuplicateResponse> {
  const response = await apiClient
    .get(`members/nickname/${encodeURIComponent(nickname)}`)
    .json<ApiResponse<CheckNicknameDuplicateResponse>>();
  return response.result;
}