import catalogData from "./ItalianTranslations.json";

const ItalianTranslations = {
  messages: catalogData,
};

export const ItalianTranslationsApi = {
  ...ItalianTranslations,
  default: ItalianTranslations,
};
