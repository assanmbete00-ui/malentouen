import {
  isNavigationItemActive,
} from "./navigation";

describe("navigation helpers", () => {
  it("keeps nested route activation consistent with the router", () => {
    expect(isNavigationItemActive("/projects/ongoing", "/projects")).toBe(true);
    expect(isNavigationItemActive("/contact", "/contact")).toBe(true);
    expect(isNavigationItemActive("/", "/")).toBe(true);
  });
});
