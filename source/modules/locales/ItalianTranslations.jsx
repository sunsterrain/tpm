import catalogData from "../catalogs/ItalianTranslations.json";
const e = {
  exports: {},
};
const exports = e.exports;
e.exports = {
  messages: catalogData,
};
const ItalianTranslations = e.exports;
const ItalianTranslationsApi = {
  ...e.exports,
  default: ItalianTranslations,
};
export { ItalianTranslationsApi };
