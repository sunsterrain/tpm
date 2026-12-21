import catalogData from "../catalogs/RussianTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const RussianTranslations = options.exports;
const RussianTranslationsApi = {
  ...options.exports,
  default: RussianTranslations,
};
export { RussianTranslationsApi };
