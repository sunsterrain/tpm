import catalogData from "../catalogs/DesignAgents.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const DesignAgents = options.exports;
export { DesignAgents as default };
