import catalogData from "../catalogs/FireworksModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const FireworksModels = options.exports;
export { FireworksModels as default };
