import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateDefaultModel = async () => {
  let e,
    t = tryParseJson(Storage_o().getItem("TM_useDefaultModel"));
  "gpt-3.5-turbo-0613" === t && (e = "gpt-3.5-turbo"), "setapp-gpt-3.5-turbo-0613" === t && (e = "setapp-gpt-3.5-turbo"), "gpt-4-0613" === t && (e = "gpt-4"), ["claude-v1", "claude-v1-100k", "claude-instant-v1", "claude-instant-v1-100k"].includes(t) && (e = t.replace("v1", "1")), e && (console.log("Migrated new model", e), Storage_o().setItem("TM_useDefaultModel", e));
};
