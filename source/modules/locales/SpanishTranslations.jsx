import catalogData from "../catalogs/SpanishTranslations.json";
const a = {
  exports: {},
};
const exports = a.exports;
a.exports = {
  messages: catalogData,
};
const SpanishTranslations = a.exports;
const SpanishTranslationsApi = {
  ...a.exports,
  default: SpanishTranslations,
};
export { SpanishTranslationsApi };
