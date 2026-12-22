import catalogData from "../catalogs/RussianTranslations.json";
const RussianTranslations = {
  messages: catalogData,
};
const RussianTranslationsApi = {
  ...RussianTranslations,
  default: RussianTranslations,
};
export { RussianTranslationsApi };
