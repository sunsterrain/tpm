import catalogData from "../catalogs/DutchTranslations.json";
const DutchTranslations = {
  messages: catalogData,
};
const DutchTranslationsApi = {
  ...DutchTranslations,
  default: DutchTranslations,
};
export { DutchTranslationsApi };
