import type { MovieCardItem } from "../../types/movie-card-item";
import { cn } from "../../utils/cn";
import MovieCard from "./movie-card";

interface MovieGridProps {
  movies: MovieCardItem[];
  cardSize: "small" | "large";
  onToggleBookmark: (movieId: number) => void;
}

const FIRST_ROW_COUNT = { small: 5, large: 3 };
const IMAGE_SIZES = {
  small: "(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  large: "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw",
};

export default function MovieGrid({
  movies,
  cardSize,
  onToggleBookmark,
}: MovieGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 items-start gap-6 sm:grid-cols-2",
        cardSize === "small"
          ? "lg:grid-cols-3 xl:grid-cols-5"
          : "lg:grid-cols-2 xl:grid-cols-3",
      )}
    >
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          imageSizes={IMAGE_SIZES[cardSize]}
          isAboveFold={index < FIRST_ROW_COUNT[cardSize]}
          onToggleBookmark={onToggleBookmark}
        />
      ))}
    </div>
  );
}