import catalogData from "./GreekTranslations.json";

const GreekTranslations = {
  messages: catalogData,
};

export const GreekTranslationsApi = {
  ...GreekTranslations,
  default: GreekTranslations,
};
