import catalogData from "../catalogs/UkrainianTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const UkrainianTranslations = n.exports;
const UkrainianTranslationsApi = {
  ...n.exports,
  default: UkrainianTranslations,
};
export { UkrainianTranslationsApi };
