const MAX_TMDB_PAGE = 500;

export function parsePage(value?: string) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 && page <= MAX_TMDB_PAGE ? page : undefined;
}