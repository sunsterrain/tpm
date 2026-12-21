import catalogData from "../catalogs/XaiModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const XaiModels = options.exports;
export { XaiModels as default };
