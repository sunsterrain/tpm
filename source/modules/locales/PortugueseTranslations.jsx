import catalogData from "../catalogs/PortugueseTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const PortugueseTranslations = options.exports;
const PortugueseTranslationsApi = {
  ...options.exports,
  default: PortugueseTranslations,
};
export { PortugueseTranslationsApi };
