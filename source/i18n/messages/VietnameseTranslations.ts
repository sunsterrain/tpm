import catalogData from "./VietnameseTranslations.json";

const VietnameseTranslations = {
  messages: catalogData,
};

export const VietnameseTranslationsApi = {
  ...VietnameseTranslations,
  default: VietnameseTranslations,
};
