import catalogData from "../catalogs/ArabicTranslations.json";
const ArabicTranslations = {
  messages: catalogData,
};
const ArabicTranslationsApi = {
  ...ArabicTranslations,
  default: ArabicTranslations,
};
export { ArabicTranslationsApi };
