import catalogData from "../catalogs/RussianTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const RussianTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { RussianTranslationsApi };
