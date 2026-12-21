import catalogData from "../catalogs/OllamaCloudModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const OllamaCloudModels = options.exports;
export { OllamaCloudModels as default };
