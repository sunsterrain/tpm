import catalogData from "../catalogs/MarketingAgents.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const MarketingAgents = options.exports;
export { MarketingAgents as default };
