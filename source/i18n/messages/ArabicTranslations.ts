import catalogData from "./ArabicTranslations.json";

const ArabicTranslations = {
  messages: catalogData,
};

export const ArabicTranslationsApi = {
  ...ArabicTranslations,
  default: ArabicTranslations,
};
