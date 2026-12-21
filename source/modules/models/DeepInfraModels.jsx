import catalogData from "../catalogs/DeepInfraModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const DeepInfraModels = options.exports;
export { DeepInfraModels as default };
