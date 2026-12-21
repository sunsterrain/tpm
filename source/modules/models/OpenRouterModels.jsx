import catalogData from "../catalogs/OpenRouterModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const OpenRouterModels = options.exports;
export { OpenRouterModels as default };
