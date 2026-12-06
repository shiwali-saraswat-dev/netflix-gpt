import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import hi from "./locales/hi.json";

// To add a language: add one line here and one JSON file in locales/
export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", tmdb: "en-US", translation: en },
  { code: "hi", label: "हिन्दी", tmdb: "hi-IN", translation: hi },
];

// Keep <html lang="..."> in sync (helps screen readers and browser translation)
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

i18n
  .use(LanguageDetector) // picks saved choice, else the browser language
  .use(initReactI18next)
  .init({
    resources: Object.fromEntries(
      SUPPORTED_LANGUAGES.map(({ code, translation }) => [code, { translation }])
    ),
    supportedLngs: SUPPORTED_LANGUAGES.map(({ code }) => code),
    fallbackLng: "en", // missing key or unsupported language -> English
    load: "languageOnly", // treat "en-US" and "en-IN" as "en"
    interpolation: { escapeValue: false }, // React already escapes output
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"], // remembers the choice after refresh
    },
  });

export default i18n;