import catalogData from "./catalogs/English.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = {
  messages: catalogData
};
const EnglishApi = {
  ...t.exports,
  default: t.exports
};
export { EnglishApi };
