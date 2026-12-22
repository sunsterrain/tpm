import catalogData from "../catalogs/SpanishTranslations.json";
const SpanishTranslations = {
  messages: catalogData,
};
const SpanishTranslationsApi = {
  ...SpanishTranslations,
  default: SpanishTranslations,
};
export { SpanishTranslationsApi };
