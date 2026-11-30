import { MovieListPage } from "../views/movies/movie-list-page";
import { parsePage } from "../utils/parse-page";

interface HomeProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { page } = await searchParams;
  return <MovieListPage page={parsePage(page)} />;
}