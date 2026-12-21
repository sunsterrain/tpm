import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateDefaultModel = async () => {
  let e,
    t = tryParseJson(getLocalStorage().getItem("TM_useDefaultModel"));
  "gpt-3.5-turbo-0613" === t && (e = "gpt-3.5-turbo");
  "setapp-gpt-3.5-turbo-0613" === t && (e = "setapp-gpt-3.5-turbo");
  "gpt-4-0613" === t && (e = "gpt-4");
  [
    "claude-v1",
    "claude-v1-100k",
    "claude-instant-v1",
    "claude-instant-v1-100k",
  ].includes(t) && (e = t.replace("v1", "1"));
  if (e) {
    console.log("Migrated new model", e);
    getLocalStorage().setItem("TM_useDefaultModel", e);
  }
};
