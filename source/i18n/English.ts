import catalogData from "./messages/English.json";

const English = {
  messages: catalogData,
};

export const EnglishApi = {
  ...English,
  default: English,
};

export default English;
