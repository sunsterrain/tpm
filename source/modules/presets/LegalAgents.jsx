import catalogData from "../catalogs/LegalAgents.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const LegalAgents = options.exports;
export { LegalAgents as default };
