import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { getContrastRatio } from "@mui/material/styles";
import { unstable_styleFunctionSx as resolveSx } from "@mui/system";
import theme from "../../constants/theme";
import navigationStyles from "./sub_components/navigation_item/styles";
import languageStyles from "./sub_components/language_selector/styles";
import drawerLanguageStyles from "./sub_components/mobile_drawer/sub_components/drawer_language/styles";
import userEvent from "@testing-library/user-event";
import ScrollToTop from "../scroll_to_top";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter, useLocation } from "react-router-dom";
import Header from "./index";
import Button from "../button";
import fr from "../../../public/locales/fr/translate.json";
import en from "../../../public/locales/en/translate.json";

// CRA's older resolver cannot read this installed router's package exports.
// Forward to the real CommonJS implementation, without mocking navigation.
jest.mock("react-router-dom", () => {
  Object.assign(global, { TextEncoder: require("util").TextEncoder, TextDecoder: require("util").TextDecoder });
  return require("../../../node_modules/react-router/dist/development/index.js");
}, { virtual: true });
jest.mock("@hooks/use_translate", () => ({ __esModule: true, default: require("../../hooks/use_translate").default }), { virtual: true });
jest.mock("@components/logo", () => require("../logo"), { virtual: true });
jest.mock("@components/button", () => require("../button"), { virtual: true });
jest.mock("@constants/navigation", () => require("../../constants/navigation"), { virtual: true });
jest.mock("@constants/layout", () => require("../../constants/layout"), { virtual: true });
jest.mock("@constants/colors", () => require("../../constants/colors"), { virtual: true });
jest.mock("@constants/organization", () => require("../../constants/organization"), { virtual: true });
jest.mock("@assets/logo/malentouen-logo.svg", () => require("../../assets/logo/malentouen-logo.svg"), { virtual: true });
jest.mock("@assets/logo/malentouen-logo-light.svg", () => require("../../assets/logo/malentouen-logo-light.svg"), { virtual: true });
jest.mock("@assets/images/history/history.png", () => require("../../assets/images/history/history.png"), { virtual: true });

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>;
}

beforeEach(() => { jest.spyOn(window, "scrollTo").mockImplementation(() => {}); });
afterEach(() => { jest.restoreAllMocks(); });

async function setup() {
  const i18n = createInstance();
  await i18n.init({ lng: "fr", fallbackLng: "fr", resources: { fr: { translation: fr }, en: { translation: en } } });
  render(<I18nextProvider i18n={i18n}><MemoryRouter basename="/malentouen" initialEntries={["/malentouen/news/sample"]}>
    <Header /><ScrollToTop /><main tabIndex={-1}><Location /></main>
  </MemoryRouter></I18nextProvider>);
  return i18n;
}

it("exposes drawer state, traps focus, closes on Escape and restores the trigger focus", async () => {
  await setup();
  const trigger = screen.getByRole("button", { name: fr.HEADER_OPEN_MENU });
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  act(() => trigger.focus());
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: fr.HEADER_NAVIGATION });
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(trigger.getAttribute("aria-controls")).toBe(dialog.id);
  expect(dialog.contains(document.activeElement)).toBe(true);
  act(() => userEvent.tab());
  expect(dialog.contains(document.activeElement)).toBe(true);
  fireEvent.keyDown(document.activeElement!, { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it("keeps nested News active, uses basename-aware links, and closes the drawer after selection", async () => {
  await setup();
  fireEvent.click(screen.getByRole("button", { name: fr.HEADER_OPEN_MENU }));
  const dialog = screen.getByRole("dialog");
  expect(within(dialog).getByRole("link", { name: fr.NAVIGATION_NEWS }).getAttribute("aria-current")).toBe("page");
  const contact = within(dialog).getByRole("link", { name: fr.NAVIGATION_CONTACT });
  expect(contact.getAttribute("href")).toBe("/malentouen/contact");
  fireEvent.click(contact);
  expect(screen.getByTestId("location").textContent).toBe("/contact");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(screen.getByRole("main"));
});

it("updates language controls and navigation through the real i18next instance", async () => {
  const i18n = await setup();
  fireEvent.click(screen.getByRole("button", { name: fr.LANGUAGE_ENGLISH }));
  await waitFor(() => expect(i18n.language).toBe("en"));
  expect(screen.getByRole("button", { name: en.LANGUAGE_ENGLISH }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("button", { name: en.HEADER_OPEN_MENU })).toBeTruthy();
  await act(async () => { await i18n.changeLanguage("fr"); });
  expect(screen.getByRole("button", { name: fr.LANGUAGE_FRENCH }).getAttribute("aria-pressed")).toBe("true");
});

it("routes internal buttons through the basename and leaves external and mail links intact", () => {
  render(<MemoryRouter basename="/malentouen" initialEntries={["/malentouen/"]}>
    <Button href="/contact#form">Contact</Button>
    <Button href="https://example.invalid/">External</Button>
    <Button href="mailto:visitor@example.invalid">Email</Button>
    <Button href="//example.invalid/">Protocol relative</Button>
    <Button type="submit">Submit</Button>
    <Location />
  </MemoryRouter>);
  expect(screen.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("/malentouen/contact#form");
  expect(screen.getByRole("link", { name: "External" }).getAttribute("href")).toBe("https://example.invalid/");
  expect(screen.getByRole("link", { name: "Email" }).getAttribute("href")).toBe("mailto:visitor@example.invalid");
  expect(screen.getByRole("link", { name: "Protocol relative" }).getAttribute("href")).toBe("//example.invalid/");
  expect(screen.getByRole("button", { name: "Submit" }).getAttribute("type")).toBe("submit");
  fireEvent.click(screen.getByRole("link", { name: "Contact" }));
  expect(screen.getByTestId("location").textContent).toBe("/contact");
});

it("uses a solid surface by default and only overlays when explicitly allowed", async () => {
  const i18n = createInstance();
  await i18n.init({ lng: "fr", resources: { fr: { translation: fr } } });
  const view = (mode?: "solid" | "overlay") => <I18nextProvider i18n={i18n}>
    <MemoryRouter><Header mode={mode} /><button>Outside</button></MemoryRouter>
  </I18nextProvider>;
  const { container, rerender } = render(view());
  const header = container.querySelector("header")!;
  expect(getComputedStyle(header).backgroundColor).not.toBe("transparent");
  rerender(view("overlay"));
  expect(getComputedStyle(header).backgroundColor).toBe("transparent");
  const home = within(header).getByRole("link", { name: /logo|Malentouen/i });
  act(() => home.focus());
  expect(getComputedStyle(header).backgroundColor).not.toBe("transparent");
  expect(document.activeElement).toBe(home);
  act(() => screen.getByRole("button", { name: "Outside" }).focus());
  expect(getComputedStyle(header).backgroundColor).toBe("transparent");
  Object.defineProperty(window, "scrollY", { configurable: true, value: 120 });
  fireEvent.scroll(window);
  expect(getComputedStyle(header).backgroundColor).not.toBe("transparent");
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  fireEvent.scroll(window);
  fireEvent.mouseEnter(header);
  expect(getComputedStyle(header).backgroundColor).not.toBe("transparent");
  fireEvent.mouseLeave(header);
  expect(getComputedStyle(header).backgroundColor).toBe("transparent");
});

it("closes through the translated internal drawer control and restores focus", async () => {
  await setup();
  const trigger = screen.getByRole("button", { name: fr.HEADER_OPEN_MENU });
  act(() => trigger.focus());
  fireEvent.click(trigger);
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: fr.HEADER_CLOSE_MENU }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(trigger);
});


it("keeps active navigation and language text at AA contrast on the solid surface", () => {
  for (const sx of [navigationStyles.item(true, "desktop", false), languageStyles.button(true, false), drawerLanguageStyles.item(true)]) {
    const style = resolveSx({ theme, sx }) as { color: string; "&:focus-visible": { outlineColor: string } };
    expect(getContrastRatio(style.color, theme.palette.background.paper)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(style["&:focus-visible"].outlineColor, theme.palette.background.paper)).toBeGreaterThanOrEqual(3);
  }
});
