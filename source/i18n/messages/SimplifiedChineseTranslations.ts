import catalogData from "./SimplifiedChineseTranslations.json";

const SimplifiedChineseTranslations = {
  messages: catalogData,
};

export const SimplifiedChineseTranslationsApi = {
  ...SimplifiedChineseTranslations,
  default: SimplifiedChineseTranslations,
};
