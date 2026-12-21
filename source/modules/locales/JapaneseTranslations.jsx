import catalogData from "../catalogs/JapaneseTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const JapaneseTranslations = options.exports;
const JapaneseTranslationsApi = {
  ...options.exports,
  default: JapaneseTranslations,
};
export { JapaneseTranslationsApi };
