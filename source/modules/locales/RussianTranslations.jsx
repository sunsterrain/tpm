import catalogData from "../catalogs/RussianTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const RussianTranslations = n.exports;
const RussianTranslationsApi = {
  ...n.exports,
  default: RussianTranslations,
};
export { RussianTranslationsApi };
