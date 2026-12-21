import catalogData from "../catalogs/GroqModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const GroqModels = options.exports;
export { GroqModels as default };
