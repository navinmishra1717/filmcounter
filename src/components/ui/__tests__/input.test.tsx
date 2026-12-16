import { fireEvent, render, screen } from "@testing-library/react";
import { Input } from "../input";

describe("Input", () => {
  it("renders a bare input when no label is given", () => {
    render(<Input aria-label="Search movies" />);

    expect(screen.getByRole("textbox", { name: "Search movies" })).toBeInTheDocument();
  });

  it("links the label to the input", () => {
    render(<Input label="Mobile number" />);

    expect(screen.getByLabelText("Mobile number")).toBeInTheDocument();
  });

  it("keeps a given id", () => {
    render(<Input label="Mobile number" id="phone" />);

    expect(screen.getByLabelText("Mobile number")).toHaveAttribute("id", "phone");
  });

  it("calls onChange with the typed value", () => {
    const onChange = jest.fn();
    render(<Input label="Mobile number" onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Mobile number"), { target: { value: "555" } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].target.value).toBe("555");
  });
});
