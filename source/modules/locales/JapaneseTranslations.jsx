import catalogData from "../catalogs/JapaneseTranslations.json";
const t = {
  exports: {},
};
const exports = t.exports;
t.exports = {
  messages: catalogData,
};
const JapaneseTranslations = t.exports;
const JapaneseTranslationsApi = {
  ...t.exports,
  default: JapaneseTranslations,
};
export { JapaneseTranslationsApi };
