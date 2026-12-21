import catalogData from "../catalogs/ChutesModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const ChutesModels = options.exports;
export { ChutesModels as default };
