import type { Metadata } from "next";
import { MoviesPage, type MoviesSearchParams } from "@/components/home/movies-page";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "Movies — FilmCounter" };

export default function MoviesRoute({ searchParams }: { searchParams: MoviesSearchParams }) {
  return <MoviesPage basePath={ROUTES.movies} searchParams={searchParams} />;
}
