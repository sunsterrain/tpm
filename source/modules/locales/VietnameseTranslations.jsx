import catalogData from "../catalogs/VietnameseTranslations.json";
const VietnameseTranslations = {
  messages: catalogData,
};
const VietnameseTranslationsApi = {
  ...VietnameseTranslations,
  default: VietnameseTranslations,
};
export { VietnameseTranslationsApi };
