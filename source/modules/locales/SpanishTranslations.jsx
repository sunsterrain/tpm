import catalogData from "../catalogs/SpanishTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const SpanishTranslations = options.exports;
const SpanishTranslationsApi = {
  ...options.exports,
  default: SpanishTranslations,
};
export { SpanishTranslationsApi };
