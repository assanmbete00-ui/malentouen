import { createInstance } from "i18next";
import fr from "../../../public/locales/fr/translate.json";
import en from "../../../public/locales/en/translate.json";

it("resolves the previously missing functional actions in both languages without fallback", async () => {
  const i18n = createInstance();
  await i18n.init({ lng: "en", fallbackLng: false, resources: { fr: { translation: fr }, en: { translation: en } } });
  for (const language of ["fr", "en"] as const) {
    await i18n.changeLanguage(language);
    for (const key of ["back_to_login", "HOME_CHIEF_MESSAGE_ACTION", "ABOUT_EXPLORE_PLATFORM_ACTION"] as const) {
      const result = i18n.t(key, { returnDetails: true });
      expect(result.res).toBe(({ fr, en })[language][key]);
      expect(result.res).not.toBe(key);
      expect(result.usedLng).toBe(language);
    }
  }
});
