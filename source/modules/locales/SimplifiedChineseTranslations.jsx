import catalogData from "../catalogs/SimplifiedChineseTranslations.json";
const SimplifiedChineseTranslations = {
  messages: catalogData,
};
const SimplifiedChineseTranslationsApi = {
  ...SimplifiedChineseTranslations,
  default: SimplifiedChineseTranslations,
};
export { SimplifiedChineseTranslationsApi };
