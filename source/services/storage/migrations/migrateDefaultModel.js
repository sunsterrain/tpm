import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateDefaultModel = async () => {
  let defaultModelID;
  const storedDefaultModel = tryParseJson(
    getLocalStorage().getItem("TM_useDefaultModel"),
  );
  if (storedDefaultModel === "gpt-3.5-turbo-0613") {
    defaultModelID = "gpt-3.5-turbo";
  }
  if (storedDefaultModel === "setapp-gpt-3.5-turbo-0613") {
    defaultModelID = "setapp-gpt-3.5-turbo";
  }
  if (storedDefaultModel === "gpt-4-0613") {
    defaultModelID = "gpt-4";
  }
  if (
    [
      "claude-v1",
      "claude-v1-100k",
      "claude-instant-v1",
      "claude-instant-v1-100k",
    ].includes(storedDefaultModel)
  ) {
    defaultModelID = storedDefaultModel.replace("v1", "1");
  }
  if (defaultModelID) {
    console.log("Migrated new model", defaultModelID);
    getLocalStorage().setItem("TM_useDefaultModel", defaultModelID);
  }
};
