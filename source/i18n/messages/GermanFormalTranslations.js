import catalogData from "./GermanFormalTranslations.json";

const GermanFormalTranslations = {
  messages: catalogData,
};

export const GermanFormalTranslationsApi = {
  ...GermanFormalTranslations,
  default: GermanFormalTranslations,
};
