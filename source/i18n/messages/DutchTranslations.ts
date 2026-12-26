import catalogData from "./DutchTranslations.json";

const DutchTranslations = {
  messages: catalogData,
};

export const DutchTranslationsApi = {
  ...DutchTranslations,
  default: DutchTranslations,
};
