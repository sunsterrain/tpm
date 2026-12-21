import catalogData from "../catalogs/ExampleChatData.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const ExampleChatDataApi = {
  ...t.exports,
  default: t.exports
};
export { ExampleChatDataApi };
