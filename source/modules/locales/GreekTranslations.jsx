import catalogData from "../catalogs/GreekTranslations.json";
const GreekTranslations = {
  messages: catalogData,
};
const GreekTranslationsApi = {
  ...GreekTranslations,
  default: GreekTranslations,
};
export { GreekTranslationsApi };
