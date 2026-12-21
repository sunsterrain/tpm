import catalogData from "../catalogs/UkrainianTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const UkrainianTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { UkrainianTranslationsApi };
