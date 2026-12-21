import catalogData from "../catalogs/VercelGatewayModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const VercelGatewayModelsApi = {
  ...t.exports,
  default: t.exports
};
export { VercelGatewayModelsApi };
