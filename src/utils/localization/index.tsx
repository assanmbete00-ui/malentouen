import i18n from "i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import Backend from "i18next-http-backend"
import { initReactI18next } from "react-i18next"

// Keep the document language aligned with the same i18next instance as the UI.
const syncDocumentLanguage = (language: string) => {
  document.documentElement.lang = language;
};
i18n.on("languageChanged", syncDocumentLanguage);

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: "fr",
    fallbackLng: "fr",
    debug: true,
    backend: {
          loadPath: `${process.env.PUBLIC_URL}/locales/{{lng}}/translate.json`,
        },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n
