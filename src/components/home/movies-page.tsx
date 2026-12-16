import { SiteHeader } from "@/components/common/site-header";
import { COMING_SOON, NOW_SHOWING } from "@/lib/movies";
import { Hero } from "./hero";
import { MovieListing } from "./movie-listing";

export type MoviesSearchParams = Promise<{ tab?: string | string[]; q?: string | string[] }>;

type Props = {
  /** The route rendering this page ("/" or "/movies"); tab links stay on it. */
  basePath: string;
  searchParams: MoviesSearchParams;
};

// The movie listing page, shared by the home route and /movies.
export async function MoviesPage({ basePath, searchParams }: Props) {
  const { tab, q } = await searchParams;
  const isSoon = tab === "soon";
  const query = typeof q === "string" ? q.trim().toLowerCase() : "";
  const movies = (isSoon ? COMING_SOON : NOW_SHOWING).filter((m) => m.title.toLowerCase().includes(query));

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <MovieListing tab={isSoon ? "soon" : "now"} movies={movies} basePath={basePath} />
      </main>
    </>
  );
}
