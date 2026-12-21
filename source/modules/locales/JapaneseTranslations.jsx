import catalogData from "../catalogs/JapaneseTranslations.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = {
  messages: catalogData
};
const JapaneseTranslationsApi = {
  ...t.exports,
  default: t.exports
};
export { JapaneseTranslationsApi };
