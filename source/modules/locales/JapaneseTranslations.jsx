import catalogData from "../catalogs/JapaneseTranslations.json";
const JapaneseTranslations = {
  messages: catalogData,
};
const JapaneseTranslationsApi = {
  ...JapaneseTranslations,
  default: JapaneseTranslations,
};
export { JapaneseTranslationsApi };
