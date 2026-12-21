import catalogData from "../catalogs/UkrainianTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const UkrainianTranslations = options.exports;
const UkrainianTranslationsApi = {
  ...options.exports,
  default: UkrainianTranslations,
};
export { UkrainianTranslationsApi };
