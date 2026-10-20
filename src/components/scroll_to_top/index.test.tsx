import { fireEvent, render, screen } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import ScrollToTop from "./index";

jest.mock("react-router-dom", () => {
  Object.assign(global, { TextEncoder: require("util").TextEncoder, TextDecoder: require("util").TextDecoder });
  return require("../../../node_modules/react-router/dist/development/index.js");
}, { virtual: true });

beforeEach(() => { jest.spyOn(window, "scrollTo").mockImplementation(() => {}); });
afterEach(() => { jest.restoreAllMocks(); });

it("resets scroll and focuses the main content on page changes, preserving focus on query changes", () => {
  render(<MemoryRouter initialEntries={["/news/first"]}>
    <ScrollToTop />
    <main tabIndex={-1}><input aria-label="Edit" /></main>
    <Link to="/news/second">Article</Link><Link to="/news/second?filter=all">Filter</Link>
  </MemoryRouter>);
  const main = screen.getByRole("main");
  expect(document.activeElement).toBe(main);
  fireEvent.click(screen.getByRole("link", { name: "Article" }));
  expect(window.scrollTo).toHaveBeenLastCalledWith(0, 0);
  expect(document.activeElement).toBe(main);
  screen.getByRole("textbox").focus();
  const count = jest.mocked(window.scrollTo).mock.calls.length;
  fireEvent.click(screen.getByRole("link", { name: "Filter" }));
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
  expect(window.scrollTo).toHaveBeenCalledTimes(count);
});

it("honors decoded fragments and the fixed header, without resetting missing or malformed anchors", () => {
  render(<MemoryRouter initialEntries={["/about"]}>
    <header data-testid="header" /><ScrollToTop />
    <main tabIndex={-1}><section id="section été" data-testid="target">Section</section></main>
    <Link to="/about#section%20%C3%A9t%C3%A9">Section link</Link>
    <Link to="/contact#absent">Missing</Link><Link to="/contact#%ZZ">Malformed</Link>
  </MemoryRouter>);
  const target = screen.getByTestId("target");
  jest.spyOn(screen.getByTestId("header"), "getBoundingClientRect").mockReturnValue({ height: 128 } as DOMRect);
  jest.spyOn(target, "getBoundingClientRect").mockReturnValue({ top: 500 } as DOMRect);
  fireEvent.click(screen.getByRole("link", { name: "Section link" }));
  expect(window.scrollTo).toHaveBeenLastCalledWith(0, 372);
  expect(document.activeElement).toBe(target);
  expect(target.hasAttribute("tabindex")).toBe(false);
  const count = jest.mocked(window.scrollTo).mock.calls.length;
  fireEvent.click(screen.getByRole("link", { name: "Missing" }));
  fireEvent.click(screen.getByRole("link", { name: "Malformed" }));
  expect(window.scrollTo).toHaveBeenCalledTimes(count);
});
