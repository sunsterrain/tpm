import catalogData from "../catalogs/ItalianTranslations.json";
const ItalianTranslations = {
  messages: catalogData,
};
const ItalianTranslationsApi = {
  ...ItalianTranslations,
  default: ItalianTranslations,
};
export { ItalianTranslationsApi };
