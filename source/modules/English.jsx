import catalogData from "./catalogs/English.json";
const t = {
  exports: {},
};
const exports = t.exports;
t.exports = {
  messages: catalogData,
};
const English = t.exports;
const EnglishApi = {
  ...t.exports,
  default: English,
};
export { EnglishApi };
export { English as default };
