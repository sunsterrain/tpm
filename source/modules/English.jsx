import catalogData from "./catalogs/English.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const English = options.exports;
const EnglishApi = {
  ...options.exports,
  default: English,
};
export { EnglishApi };
export { English as default };
