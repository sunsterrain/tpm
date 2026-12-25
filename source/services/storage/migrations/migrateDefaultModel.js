import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateDefaultModel = async () => {
  let text;
  const storedDefaultModel = tryParseJson(
    getLocalStorage().getItem("TM_useDefaultModel"),
  );
  if (storedDefaultModel === "gpt-3.5-turbo-0613") {
    text = "gpt-3.5-turbo";
  }
  if (storedDefaultModel === "setapp-gpt-3.5-turbo-0613") {
    text = "setapp-gpt-3.5-turbo";
  }
  if (storedDefaultModel === "gpt-4-0613") {
    text = "gpt-4";
  }
  if (
    [
      "claude-v1",
      "claude-v1-100k",
      "claude-instant-v1",
      "claude-instant-v1-100k",
    ].includes(storedDefaultModel)
  ) {
    text = storedDefaultModel.replace("v1", "1");
  }
  if (text) {
    console.log("Migrated new model", text);
    getLocalStorage().setItem("TM_useDefaultModel", text);
  }
};
