import catalogData from "../catalogs/MistralModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const MistralModels = options.exports;
export { MistralModels as default };
