import { fireEvent, render, screen } from "@testing-library/react";
import MediaLightbox from "./index";

jest.mock("@components/media_with_skeleton", () => require("../media_with_skeleton"), { virtual: true });

const labels = { close: "Close", previous: "Previous", next: "Next" };

it("names the dialog from its existing title and keeps keyboard navigation and Escape working", () => {
  const onChange = jest.fn();
  const onClose = jest.fn();
  render(<MediaLightbox open items={[{ id: "first", src: "first.jpg", alt: "First image", title: "First title" }, { id: "second", src: "second.jpg", alt: "Second image", title: "Second title" }]} activeIndex={0} labels={labels} onClose={onClose} onChange={onChange} />);
  const dialog = screen.getByRole("dialog", { name: "First title" });
  expect(dialog.getAttribute("aria-labelledby")).toBe(screen.getByText("First title").id);
  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(onChange).toHaveBeenLastCalledWith(1);
  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(onChange).toHaveBeenLastCalledWith(1);
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(onClose).toHaveBeenCalled();
});

it("uses the existing alternative as a name when there is no title", () => {
  render(<MediaLightbox open items={[{ id: "only", src: "only.jpg", alt: "Existing description" }]} activeIndex={0} labels={labels} onClose={() => {}} onChange={() => {}} />);
  expect(screen.getByRole("dialog", { name: "Existing description" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Next" })).toBeNull();
});
