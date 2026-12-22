import i18n from "./index";
import fr from "../../../public/locales/fr/translate.json";
import en from "../../../public/locales/en/translate.json";

// Avoid HTTP in this configuration test; use the existing local dictionaries.
jest.mock("i18next-http-backend", () => {
  jest.spyOn(console, "log").mockImplementation(() => {});
  return class Backend {
    static type = "backend";
    read(language: string, _namespace: string, callback: (error: null, data: object) => void) {
      callback(null, language.startsWith("en") ? require("../../../public/locales/en/translate.json") : require("../../../public/locales/fr/translate.json"));
    }
  };
});

afterAll(() => { jest.restoreAllMocks(); });

it("keeps document lang aligned on initialization and FR/EN switches", async () => {
  if (!i18n.isInitialized) await new Promise<void>((resolve) => { i18n.on("initialized", () => resolve()); });
  expect(document.documentElement.lang).toBe("fr");
  await i18n.changeLanguage("en");
  expect(document.documentElement.lang).toBe("en");
  expect(i18n.t("NAVIGATION_HOME")).toBe(en.NAVIGATION_HOME);
  await i18n.changeLanguage("fr");
  expect(document.documentElement.lang).toBe("fr");
  expect(i18n.t("NAVIGATION_HOME")).toBe(fr.NAVIGATION_HOME);
});

it("provides the functional navigation and official-update labels in both languages", () => {
  for (const key of ["HEADER_NAVIGATION", "NEWS_OFFICIAL_UPDATES_VIEW_ALL", "NEWS_OFFICIAL_UPDATE_READ_COMMUNIQUE", "NEWS_OFFICIAL_UPDATE_READ_ANNOUNCEMENT", "NEWS_OFFICIAL_UPDATE_READ_NOTICE"] as const) {
    expect(fr[key].trim()).not.toBe("");
    expect(en[key].trim()).not.toBe("");
  }
});
