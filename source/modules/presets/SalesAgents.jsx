import catalogData from "../catalogs/SalesAgents.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const SalesAgents = options.exports;
export { SalesAgents as default };
