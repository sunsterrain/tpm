import {
  runMemoryCommand,
  MEMORY_COMMAND_FUNCTION_ID,
  MEMORY_PLUGIN_UUID,
} from "../../agents/MemoryCommandRuntime.jsx";
import { tryParseJson } from "../../ChatUtilities.jsx";
export async function memoryCmdHandler({ callID, params }) {
  try {
    let runMemoryCommandResult = runMemoryCommand({
      store: await this._getMemoryStore(),
      params,
      scopes: this._memoryScopes,
      sourceChatID: this._memoryChatID,
      agentID: this._memoryAgentID,
      projectID: this._memoryProjectID,
      allowedScopes: this._memoryAllowedScopes,
    });
    if (runMemoryCommandResult.store) {
      this._memoryStore = runMemoryCommandResult.store;
      this._sendEvent("memoryUpdated", {
        action: runMemoryCommandResult.action,
        memory: runMemoryCommandResult.memory,
      });
    }
    return this._toolMessage({
      name: MEMORY_COMMAND_FUNCTION_ID,
      callID,
      content: runMemoryCommandResult.content,
      pluginUUID: MEMORY_PLUGIN_UUID,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams: "string" == typeof params ? tryParseJson(params) : params,
      },
    });
  } catch (error2) {
    console.error("memory command error", error2);
    return this._toolErrorMessage({
      name: MEMORY_COMMAND_FUNCTION_ID,
      callID,
      message: error2.message || "Unable to run memory command.",
      pluginUUID: MEMORY_PLUGIN_UUID,
    });
  }
}
