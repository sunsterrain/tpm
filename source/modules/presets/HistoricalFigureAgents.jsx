import catalogData from "../catalogs/HistoricalFigureAgents.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const HistoricalFigureAgents = options.exports;
export { HistoricalFigureAgents as default };
