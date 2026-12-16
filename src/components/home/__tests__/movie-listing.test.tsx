import { render, screen, within } from "@testing-library/react";
import { Movie } from "@/lib/movies";
import { MovieListing } from "../movie-listing";

const mockMovies = [
   {
    title: "Avengers",
    fill: "#000000",
    badge: "Now Showing",
    meta: "Action | 2h 30m",
    superhit: true,
  },
  {
    title: "Batman",
    fill: "#333333",
    badge: "Coming Soon",
    meta: "Action | 2h 10m",
    superhit: false,
  },
] as Movie[];

describe("MovieListing", () => {
  it("renders movie information", () => {
    render(<MovieListing tab="now" movies={mockMovies} />);

    expect(screen.getByText("Avengers")).toBeInTheDocument();
    expect(screen.getByText("Batman")).toBeInTheDocument();
  });

  it("marks a Super Hit tag only on superhit movies", () => {
    render(<MovieListing tab="now" movies={mockMovies} />);

    const superhits = mockMovies.filter((movie) => movie.superhit).length;
    expect(screen.getAllByText("Super Hit")).toHaveLength(superhits);
  });

  it("marks Now Showing as the current tab", () => {
    render(<MovieListing tab="now" movies={mockMovies} />);

    const nav = screen.getByRole("navigation", { name: "Now Showing" });
    expect(within(nav).getByRole("link", { name: "Now Showing" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Coming Soon" })).not.toHaveAttribute("aria-current");
  });

  it("marks Coming Soon as the current tab", () => {
    render(<MovieListing tab="soon" movies={mockMovies} />);

    const nav = screen.getByRole("navigation", { name: "Coming Soon" });
    expect(within(nav).getByRole("link", { name: "Coming Soon" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Now Showing" })).not.toHaveAttribute("aria-current");
  });

  it("renders an empty list when there are no movies", () => {
    render(<MovieListing tab="now" movies={[]} />);

    expect(within(screen.getByRole("list")).queryAllByRole("listitem")).toHaveLength(0);
  });
});
