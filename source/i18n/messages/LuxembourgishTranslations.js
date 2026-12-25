import catalogData from "./LuxembourgishTranslations.json";

const LuxembourgishTranslations = {
  messages: catalogData,
};

export const LuxembourgishTranslationsApi = {
  ...LuxembourgishTranslations,
  default: LuxembourgishTranslations,
};
