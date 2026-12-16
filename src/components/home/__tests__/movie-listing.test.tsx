import { render, screen, within } from "@testing-library/react";
import { COMING_SOON, NOW_SHOWING } from "@/lib/movies";
import { MovieListing } from "../movie-listing";

describe("MovieListing", () => {
  it("renders a card for every movie", () => {
    render(<MovieListing tab="now" movies={NOW_SHOWING} />);

    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(NOW_SHOWING.length);

    for (const movie of NOW_SHOWING) {
      expect(screen.getByText(movie.title)).toBeInTheDocument();
    }
  });

  it("marks a Super Hit tag only on superhit movies", () => {
    render(<MovieListing tab="now" movies={NOW_SHOWING} />);

    const superhits = NOW_SHOWING.filter((movie) => movie.superhit).length;
    expect(screen.getAllByText("Super Hit")).toHaveLength(superhits);
  });

  it("marks Now Showing as the current tab", () => {
    render(<MovieListing tab="now" movies={NOW_SHOWING} />);

    const nav = screen.getByRole("navigation", { name: "Movie listings" });
    expect(within(nav).getByRole("link", { name: "Now Showing" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Coming Soon" })).not.toHaveAttribute("aria-current");
  });

  it("marks Coming Soon as the current tab", () => {
    render(<MovieListing tab="soon" movies={COMING_SOON} />);

    expect(screen.getByRole("link", { name: "Coming Soon" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Now Showing" })).not.toHaveAttribute("aria-current");
  });

  it("renders an empty list when there are no movies", () => {
    render(<MovieListing tab="now" movies={[]} />);

    expect(within(screen.getByRole("list")).queryAllByRole("listitem")).toHaveLength(0);
  });
});
