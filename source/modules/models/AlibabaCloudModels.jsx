import catalogData from "../catalogs/AlibabaCloudModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const AlibabaCloudModels = options.exports;
export { AlibabaCloudModels as default };
