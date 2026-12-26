import catalogData from "./FrenchTranslations.json";

const FrenchTranslations = {
  messages: catalogData,
};

export const FrenchTranslationsApi = {
  ...FrenchTranslations,
  default: FrenchTranslations,
};
