import { MoviesPage, type MoviesSearchParams } from "@/components/home/movies-page";
import { ROUTES } from "@/lib/routes";

export default function HomePage({ searchParams }: { searchParams: MoviesSearchParams }) {
  return <MoviesPage basePath={ROUTES.home} searchParams={searchParams} />;
}
