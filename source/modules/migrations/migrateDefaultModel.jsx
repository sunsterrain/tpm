import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateDefaultModel = async () => {
  let text;
  const text2 = tryParseJson(getLocalStorage().getItem("TM_useDefaultModel"));
  if (text2 === "gpt-3.5-turbo-0613") {
    text = "gpt-3.5-turbo";
  }
  if (text2 === "setapp-gpt-3.5-turbo-0613") {
    text = "setapp-gpt-3.5-turbo";
  }
  if (text2 === "gpt-4-0613") {
    text = "gpt-4";
  }
  if (
    [
      "claude-v1",
      "claude-v1-100k",
      "claude-instant-v1",
      "claude-instant-v1-100k",
    ].includes(text2)
  ) {
    text = text2.replace("v1", "1");
  }
  if (text) {
    console.log("Migrated new model", text);
    getLocalStorage().setItem("TM_useDefaultModel", text);
  }
};
