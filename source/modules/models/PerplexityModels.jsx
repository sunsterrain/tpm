import catalogData from "../catalogs/PerplexityModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const PerplexityModels = options.exports;
export { PerplexityModels as default };
