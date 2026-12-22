import catalogData from "../catalogs/LuxembourgishTranslations.json";
const LuxembourgishTranslations = {
  messages: catalogData,
};
const LuxembourgishTranslationsApi = {
  ...LuxembourgishTranslations,
  default: LuxembourgishTranslations,
};
export { LuxembourgishTranslationsApi };
