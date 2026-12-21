import catalogData from "../catalogs/VercelGatewayModels.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const VercelGatewayModels = options.exports;
export { VercelGatewayModels as default };
