import { authApi } from "../auth-api";
import type { ApiResponse } from "../types";

export interface Favorite {
  favoriteId: number;
  movieId: number;
  createdAt: string;
}

export interface FavoriteStatus {
  isFavorite: boolean;
}

function isFavorite(value: unknown): value is Favorite {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.favoriteId === "number" &&
    typeof item.movieId === "number" &&
    typeof item.createdAt === "string"
  );
}

export async function getMyFavorites() {
  const response = await authApi.get("favorites").json<ApiResponse<unknown>>();
  const result = response.result;

  if (!Array.isArray(result) || !result.every(isFavorite)) {
    throw new Error("즐겨찾기 응답 형식이 올바르지 않아요.");
  }

  return result;
}

export async function getFavoriteStatus(movieId: number) {
  const response = await authApi
    .get(`favorites/${movieId}`)
    .json<ApiResponse<FavoriteStatus>>();
  return response.result;
}

export function addFavorite(movieId: number) {
  return authApi.post("favorites", { json: { movieId } }).json<ApiResponse<Favorite>>();
}

export function removeFavorite(movieId: number) {
  return authApi.delete(`favorites/${movieId}`).json<ApiResponse<null>>();
}