import catalogData from "../catalogs/GermanInformalTranslations.json";
const GermanInformalTranslations = {
  messages: catalogData,
};
const GermanInformalTranslationsApi = {
  ...GermanInformalTranslations,
  default: GermanInformalTranslations,
};
export { GermanInformalTranslationsApi };
