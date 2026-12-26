import catalogData from "./SpanishTranslations.json";

const SpanishTranslations = {
  messages: catalogData,
};

export const SpanishTranslationsApi = {
  ...SpanishTranslations,
  default: SpanishTranslations,
};
