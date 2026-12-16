import { fireEvent, render, screen } from "@testing-library/react";
import { Button } from "../button";

describe("Button", () => {
  it("renders a button of type button by default", () => {
    render(<Button>Buy Now</Button>);

    expect(screen.getByRole("button", { name: "Buy Now" })).toHaveAttribute("type", "button");
  });

  it("renders a submit button when type is submit", () => {
    render(<Button type="submit">Send code</Button>);

    expect(screen.getByRole("button", { name: "Send code" })).toHaveAttribute("type", "submit");
  });

  it("calls onClick when clicked", () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Buy Now</Button>);

    fireEvent.click(screen.getByRole("button", { name: "Buy Now" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies the variant and custom classes", () => {
    render(
      <Button variant="secondary" className="min-h-11">
        Cancel
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Cancel" });
    expect(button).toHaveClass("border-divider", "min-h-11");
  });

  it("does not call onClick while disabled", () => {
    const onClick = jest.fn();
    render(
      <Button disabled onClick={onClick}>
        Buy Now
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Buy Now" });
    fireEvent.click(button);

    expect(button).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });
});
