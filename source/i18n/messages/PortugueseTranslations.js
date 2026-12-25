import catalogData from "./PortugueseTranslations.json";

const PortugueseTranslations = {
  messages: catalogData,
};

export const PortugueseTranslationsApi = {
  ...PortugueseTranslations,
  default: PortugueseTranslations,
};
