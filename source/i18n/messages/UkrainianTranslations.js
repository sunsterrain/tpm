import catalogData from "./UkrainianTranslations.json";

const UkrainianTranslations = {
  messages: catalogData,
};

export const UkrainianTranslationsApi = {
  ...UkrainianTranslations,
  default: UkrainianTranslations,
};
