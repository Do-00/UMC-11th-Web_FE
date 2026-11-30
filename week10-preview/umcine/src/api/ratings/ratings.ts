import { apiClient } from "../api-client";
import { authApi } from "../auth-api";
import type { ApiResponse } from "../types";

// ===== 타입 (BE DTO 번역) =====
export interface Rating {
  ratingId: number;
  movieId: number;
  score: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RatingPage {
  content: Rating[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
}

export interface CreateRatingRequest {
  movieId: number;
  score: number;
  comment?: string;
}

export interface UpdateRatingRequest {
  ratingId: number;
  score: number;
  comment?: string;
}

// ===== 요청 함수 =====

// 공개 API → apiClient, BE 10주차부터 공통 응답(ApiResponse)으로 감싸서 옴
export async function getMemberRatings(memberId: number, page = 0): Promise<RatingPage> {
  const response = await apiClient
    .get(`members/${memberId}/ratings`, { searchParams: { page, size: 50 } })
    .json<ApiResponse<RatingPage>>();
  return response.result;
}

export async function getAllMemberRatings(memberId: number): Promise<RatingPage> {
  const firstPage = await getMemberRatings(memberId, 0);
  const content = [...firstPage.content];

  for (let page = 1; page < firstPage.totalPages; page += 1) {
    const nextPage = await getMemberRatings(memberId, page);
    content.push(...nextPage.content);
  }

  return { ...firstPage, content, hasNext: false };
}

// 로그인 필요 → authApi
export function createRating(body: CreateRatingRequest) {
  return authApi.post("ratings", { json: body }).json<ApiResponse<Rating>>();
}

export function updateRating({ ratingId, ...body }: UpdateRatingRequest) {
  return authApi.patch(`ratings/${ratingId}`, { json: body }).json<ApiResponse<Rating>>();
}

export function deleteRating(ratingId: number) {
  return authApi.delete(`ratings/${ratingId}`).json<ApiResponse<null>>();
}