import catalogData from "../catalogs/ExampleChatData.json";
const t = {
  exports: {},
};
const exports = t.exports;
t.exports = catalogData;
const ExampleChatData = t.exports;
export { ExampleChatData as default };
