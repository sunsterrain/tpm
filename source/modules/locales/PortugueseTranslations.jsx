import catalogData from "../catalogs/PortugueseTranslations.json";
const a = {
  exports: {},
};
const exports = a.exports;
a.exports = {
  messages: catalogData,
};
const PortugueseTranslations = a.exports;
const PortugueseTranslationsApi = {
  ...a.exports,
  default: PortugueseTranslations,
};
export { PortugueseTranslationsApi };
