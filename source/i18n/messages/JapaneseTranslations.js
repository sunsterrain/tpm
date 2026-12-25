import catalogData from "./JapaneseTranslations.json";

const JapaneseTranslations = {
  messages: catalogData,
};

export const JapaneseTranslationsApi = {
  ...JapaneseTranslations,
  default: JapaneseTranslations,
};
