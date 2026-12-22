import catalogData from "../catalogs/GermanFormalTranslations.json";
const GermanFormalTranslations = {
  messages: catalogData,
};
const GermanFormalTranslationsApi = {
  ...GermanFormalTranslations,
  default: GermanFormalTranslations,
};
export { GermanFormalTranslationsApi };
