import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { NAVIGATION_ITEMS } from "../constants/navigation";
import mainNavigation from "./main";

jest.mock("@layouts/main_layout", () => ({
  __esModule: true,
  default: ({ children, headerMode }: { children: ReactNode; headerMode?: string }) => <main data-testid="public-layout" data-mode={headerMode}>{children}</main>,
}), { virtual: true });
jest.mock("@pages/error", () => ({ __esModule: true, default: () => <div>Error</div> }), { virtual: true });
jest.mock("@pages/home", () => ({ __esModule: true, default: () => <div>Home</div> }), { virtual: true });
jest.mock("@pages/about", () => ({ __esModule: true, default: () => <div>About</div> }), { virtual: true });
jest.mock("@pages/events", () => ({ __esModule: true, default: () => <div>Events</div> }), { virtual: true });
jest.mock("@pages/cultures", () => ({ __esModule: true, default: () => <div>Cultures</div> }), { virtual: true });
jest.mock("@pages/news", () => ({ __esModule: true, default: () => <div>News</div> }), { virtual: true });
jest.mock("@pages/news/article", () => ({ __esModule: true, default: () => <div>NewsArticle</div> }), { virtual: true });
jest.mock("@pages/projects", () => ({ __esModule: true, default: () => <div>Projects</div> }), { virtual: true });
jest.mock("@pages/partners", () => ({ __esModule: true, default: () => <div>Partners</div> }), { virtual: true });
jest.mock("@pages/contact", () => ({ __esModule: true, default: () => <div>Contact</div> }), { virtual: true });

const publicPages = [
  ["/", "Home"], ["/about", "About"], ["/events", "Events"],
  ["/cultures", "Cultures"], ["/news", "News"], ["/news/:slug", "NewsArticle"],
  ["/projects", "Projects"], ["/partners", "Partners"], ["/contact", "Contact"],
];

describe("public route composition", () => {
  it("preserves every path, including the article parameter", () => {
    expect(mainNavigation.map((route) => route.path)).toEqual(publicPages.map(([path]) => path));
  });

  it.each(publicPages.filter(([path]) => path !== "/news/:slug"))("keeps %s associated with %s inside the overlay layout", (path, page) => {
    const route = mainNavigation.find((item) => item.path === path);
    render(<>{route?.element}</>);
    expect(screen.getByTestId("public-layout").textContent).toBe(page);
    expect(screen.getByTestId("public-layout").getAttribute("data-mode")).toBe("overlay");
  });
});

it("resolves every visible public menu item to an existing route", () => {
  const paths = mainNavigation.map((route) => route.path);
  for (const item of NAVIGATION_ITEMS.filter((item) => item.visible !== false && !item.external)) {
    expect(paths).toContain(item.path);
  }
});

it("lets the article composition choose its layout from the resolved article", () => {
  const route = mainNavigation.find((item) => item.path === "/news/:slug");
  render(<>{route?.element}</>);
  expect(screen.getByText("NewsArticle")).toBeTruthy();
  expect(screen.queryByTestId("public-layout")).toBeNull();
});
