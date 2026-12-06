import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "../i18n";

const useTmdbLanguage = () => {
  const { i18n } = useTranslation();

  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === i18n.resolvedLanguage)?.tmdb ?? "en-US"
  );
  
};

export default useTmdbLanguage;