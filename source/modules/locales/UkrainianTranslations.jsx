import catalogData from "../catalogs/UkrainianTranslations.json";
const UkrainianTranslations = {
  messages: catalogData,
};
const UkrainianTranslationsApi = {
  ...UkrainianTranslations,
  default: UkrainianTranslations,
};
export { UkrainianTranslationsApi };
