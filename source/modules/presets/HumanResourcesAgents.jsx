import catalogData from "../catalogs/HumanResourcesAgents.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const HumanResourcesAgents = options.exports;
export { HumanResourcesAgents as default };
