import { SearchPage } from "../../views/movies/search-page";
import { parsePage } from "../../utils/parse-page";

interface SearchRouteProps {
  searchParams: Promise<{ query?: string; page?: string }>;
}

export default async function SearchRoute({ searchParams }: SearchRouteProps) {
  const { query, page } = await searchParams;
  const normalizedQuery = typeof query === "string" ? query : undefined;

  return (
    <SearchPage
      key={normalizedQuery ?? ""}
      query={normalizedQuery}
      page={parsePage(page)}
    />
  );
}