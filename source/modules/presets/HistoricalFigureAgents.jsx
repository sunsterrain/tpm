import catalogData from "../catalogs/HistoricalFigureAgents.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const HistoricalFigureAgentsApi = {
  ...t.exports,
  default: t.exports
};
export { HistoricalFigureAgentsApi };
