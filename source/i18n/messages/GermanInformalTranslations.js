import catalogData from "./GermanInformalTranslations.json";

const GermanInformalTranslations = {
  messages: catalogData,
};

export const GermanInformalTranslationsApi = {
  ...GermanInformalTranslations,
  default: GermanInformalTranslations,
};
