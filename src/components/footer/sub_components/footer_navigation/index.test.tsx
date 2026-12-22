import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import FooterNavigation from "./index";

jest.mock("react-router-dom", () => {
  Object.assign(global, { TextEncoder: require("util").TextEncoder, TextDecoder: require("util").TextDecoder });
  return require("../../../../../node_modules/react-router/dist/development/index.js");
}, { virtual: true });

it("preserves internal basename, active state and protected external links independently of Header", () => {
  render(<MemoryRouter basename="/malentouen" initialEntries={["/malentouen/news"]}>
    <FooterNavigation title="Navigation" items={[
      { id: "news", label: "News", path: "/news", active: true },
      { id: "external", label: "External", path: "https://example.org", external: true },
    ]} />
  </MemoryRouter>);
  const internal = screen.getByRole("link", { name: "News" });
  expect(internal.getAttribute("href")).toBe("/malentouen/news");
  expect(internal.getAttribute("aria-current")).toBe("page");
  const external = screen.getByRole("link", { name: "External" });
  expect(external.getAttribute("href")).toBe("https://example.org");
  expect(external.getAttribute("target")).toBe("_blank");
  expect(external.getAttribute("rel")).toBe("noopener noreferrer");
});
