import catalogData from "./catalogs/English.json";
const English = {
  messages: catalogData,
};
const EnglishApi = {
  ...English,
  default: English,
};
export { EnglishApi };
export { English as default };
