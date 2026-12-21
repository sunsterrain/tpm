import catalogData from "../catalogs/ExampleChatData.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const ExampleChatData = options.exports;
export { ExampleChatData as default };
