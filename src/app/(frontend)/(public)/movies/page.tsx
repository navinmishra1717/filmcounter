import type { Metadata } from "next";

export const metadata: Metadata = { title: "Movies — FilmCounter" };

export default function MoviesPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Movies</h1>
    </main>
  );
}
