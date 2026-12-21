import catalogData from "../catalogs/PortugueseTranslations.json";
const a = {
  exports: {}
};
const exports = a.exports;
a.exports = {
  messages: catalogData
};
const PortugueseTranslationsApi = {
  ...a.exports,
  default: a.exports
};
export { PortugueseTranslationsApi };
