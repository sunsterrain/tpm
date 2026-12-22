import catalogData from "../catalogs/PortugueseTranslations.json";
const PortugueseTranslations = {
  messages: catalogData,
};
const PortugueseTranslationsApi = {
  ...PortugueseTranslations,
  default: PortugueseTranslations,
};
export { PortugueseTranslationsApi };
