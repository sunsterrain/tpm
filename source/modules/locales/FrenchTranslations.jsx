import catalogData from "../catalogs/FrenchTranslations.json";
const FrenchTranslations = {
  messages: catalogData,
};
const FrenchTranslationsApi = {
  ...FrenchTranslations,
  default: FrenchTranslations,
};
export { FrenchTranslationsApi };
