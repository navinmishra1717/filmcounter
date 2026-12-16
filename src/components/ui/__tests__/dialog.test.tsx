import { fireEvent, render, screen } from "@testing-library/react";
import { Dialog, DialogActions, DialogBody } from "../dialog";

describe("Dialog", () => {
  it("shows the title and content when open", () => {
    render(
      <Dialog open onClose={jest.fn()} title="Confirm seats">
        <DialogBody>Two seats in row F.</DialogBody>
      </Dialog>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Confirm seats")).toBeInTheDocument();
    expect(screen.getByText("Two seats in row F.")).toBeInTheDocument();
  });

  it("renders nothing when closed", () => {
    render(
      <Dialog open={false} onClose={jest.fn()} title="Confirm seats">
        Two seats in row F.
      </Dialog>,
    );

    expect(screen.queryByText("Confirm seats")).not.toBeInTheDocument();
  });

  it("calls onClose when the close button is clicked", () => {
    const onClose = jest.fn();
    render(
      <Dialog open onClose={onClose} title="Confirm seats">
        Two seats in row F.
      </Dialog>,
    );

    fireEvent.click(screen.getByRole("button", { name: /close/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("DialogBody", () => {
  it("renders children and merges classes", () => {
    render(<DialogBody className="mt-4">Body text</DialogBody>);

    const body = screen.getByText("Body text");
    expect(body).toHaveClass("mt-4", "opacity-85");
  });
});

describe("DialogActions", () => {
  it("renders its actions", () => {
    render(
      <DialogActions>
        <button type="button">Cancel</button>
        <button type="button">Confirm</button>
      </DialogActions>,
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Confirm" })).toBeInTheDocument();
  });
});
