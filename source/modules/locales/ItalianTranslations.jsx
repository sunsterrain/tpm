import catalogData from "../catalogs/ItalianTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const ItalianTranslations = options.exports;
const ItalianTranslationsApi = {
  ...options.exports,
  default: ItalianTranslations,
};
export { ItalianTranslationsApi };
