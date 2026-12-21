import catalogData from "../catalogs/SpanishTranslations.json";
const a = {
  exports: {}
};
const exports = a.exports;
a.exports = {
  messages: catalogData
};
const SpanishTranslationsApi = {
  ...a.exports,
  default: a.exports
};
export { SpanishTranslationsApi };
