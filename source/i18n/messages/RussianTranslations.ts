import catalogData from "./RussianTranslations.json";

const RussianTranslations = {
  messages: catalogData,
};

export const RussianTranslationsApi = {
  ...RussianTranslations,
  default: RussianTranslations,
};
