import type { NextRequest } from "next/server";

const TMDB_API_BASE_URL = "https://api.themoviedb.org/3";

const ALLOWED_PATHS = [/^movie\/popular$/, /^search\/movie$/, /^movie\/\d+$/];

interface TmdbRouteContext {
  params: Promise<{ path: string[] }>;
}

export async function GET(request: NextRequest, { params }: TmdbRouteContext) {
  const accessToken = process.env.TMDB_ACCESS_TOKEN;

  if (!accessToken) {
    return Response.json(
      { message: "TMDB_ACCESS_TOKEN이 설정되지 않았어요." },
      { status: 500 },
    );
  }

  const { path } = await params;
  const tmdbPath = path.join("/");

  if (!ALLOWED_PATHS.some((pattern) => pattern.test(tmdbPath))) {
    return Response.json({ message: "허용되지 않은 경로예요." }, { status: 404 });
  }

  const tmdbUrl = new URL(`${TMDB_API_BASE_URL}/${tmdbPath}`);
  tmdbUrl.search = request.nextUrl.search;

  let tmdbResponse: Response;

  try {
    tmdbResponse = await fetch(tmdbUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  } catch {
    return Response.json({ message: "TMDB 서버에 연결하지 못했어요." }, { status: 502 });
  }

  return new Response(tmdbResponse.body, {
    status: tmdbResponse.status,
    headers: {
      "Content-Type": tmdbResponse.headers.get("Content-Type") ?? "application/json",
    },
  });
}