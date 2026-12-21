import catalogData from "../catalogs/NovitaModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const NovitaModels = options.exports;
export { NovitaModels as default };
