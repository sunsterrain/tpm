import catalogData from "../catalogs/GermanFormalTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const GermanFormalTranslations = n.exports;
const GermanFormalTranslationsApi = {
  ...n.exports,
  default: GermanFormalTranslations,
};
export { GermanFormalTranslationsApi };
