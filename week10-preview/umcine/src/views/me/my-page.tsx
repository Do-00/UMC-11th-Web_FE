"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { movieQueries } from "../../api/movies/movie-queries";
import { useMeQuery } from "../../hooks/use-me-query";
import { useMyFavoritesQuery } from "../../hooks/use-favorites";
import { getTmdbPosterUrl } from "../../utils/movies/tmdb-image";
import Image from "next/image";

function FavoriteMovieCard({ movieId }: { movieId: number }) {
  const movieQuery = useQuery(movieQueries.detail(movieId));
  const movie = movieQuery.data;
  const posterUrl = movie ? getTmdbPosterUrl(movie.poster_path) : null;

  if (movieQuery.isError) {
    return (
      <li className="flex aspect-[2/3] flex-col items-center justify-center gap-2 rounded-lg bg-gray-100 text-xs text-gray-400">
        영화 정보를 불러오지 못했어요.
        <button
          type="button"
          onClick={() => movieQuery.refetch()}
          className="cursor-pointer font-semibold text-blue-600 underline"
        >
          다시 시도
        </button>
      </li>
    );
  }

  return (
    <li>
      <Link href={`/movies/${movieId}`}>
        {posterUrl ? (
          <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg">
            <Image
              src={posterUrl}
              alt={`${movie?.title} 포스터`}
              fill
              sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="aspect-[2/3] rounded-lg bg-gray-200" />
        )}
        <p className="mt-2 truncate text-sm font-semibold">
          {movie?.title ?? "불러오는 중"}
        </p>
        <p className="text-xs text-gray-400">{movie?.release_date}</p>
      </Link>
    </li>
  );
}

export function MyPage() {
  const meQuery = useMeQuery();
  const favoritesQuery = useMyFavoritesQuery();
  const me = meQuery.data;
  const favorites = favoritesQuery.data ?? [];

  if (!me && meQuery.isError) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-sm text-red-500">
        내 정보를 불러오지 못했어요.{" "}
        <button
          type="button"
          onClick={() => meQuery.refetch()}
          className="cursor-pointer font-semibold underline"
        >
          다시 시도
        </button>
      </main>
    );
  }

  if (!me) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-sm text-gray-400">
        내 정보를 불러오는 중이에요.
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">내 정보</h1>
        <Link
          href="/me/edit"
          className="rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
        >
          정보 수정
        </Link>
      </div>

      <section className="border-b border-gray-200 pb-8">
        <h2 className="mb-4 text-sm font-semibold">기본 정보</h2>
        <div className="flex items-center gap-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gray-200">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-8 w-8 text-gray-500">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0z" />
            </svg>
          </div>
          <dl className="grid flex-1 grid-cols-2 gap-4">
            <div>
              <dt className="text-xs text-gray-400">닉네임</dt>
              <dd className="mt-1 text-sm font-semibold">{me.nickname}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-400">이메일</dt>
              <dd className="mt-1 text-sm font-semibold">{me.email}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="pt-8">
        <h2 className="mb-4 text-sm font-semibold">내 즐겨찾기 영화</h2>
        {favoritesQuery.isPending ? (
          <p className="text-sm text-gray-400">즐겨찾기를 불러오는 중이에요.</p>
        ) : favoritesQuery.isError ? (
          <p className="text-sm text-red-500">
            즐겨찾기를 불러오지 못했어요.{" "}
            <button
              type="button"
              onClick={() => favoritesQuery.refetch()}
              className="cursor-pointer font-semibold underline"
            >
              다시 시도
            </button>
          </p>
        ) : favorites.length === 0 ? (
          <p className="text-sm text-gray-400">아직 즐겨찾기한 영화가 없어요.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {favorites.map((favorite) => (
              <FavoriteMovieCard key={favorite.favoriteId} movieId={favorite.movieId} />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}