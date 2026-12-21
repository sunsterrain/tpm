import catalogData from "../catalogs/ZaiModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const ZaiModels = options.exports;
export { ZaiModels as default };
