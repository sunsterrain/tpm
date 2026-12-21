import catalogData from "../catalogs/OpenCodeGoModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const OpenCodeGoModels = options.exports;
export { OpenCodeGoModels as default };
