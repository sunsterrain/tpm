import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import {
  runMemoryCommand,
  MEMORY_COMMAND_FUNCTION_ID,
  MEMORY_PLUGIN_UUID,
} from "../../../agents/MemoryCommandRuntime.ts";
import { tryParseJson } from "../../../../shared/utils/data.ts";

export async function memoryCmdHandler(
  this: ModelResponseGenerator,
  { callID, params }: { callID: string; params: Record<string, any> },
) {
  try {
    const commandResult = runMemoryCommand({
      store: await this._getMemoryStore(),
      params,
      scopes: this._memoryScopes,
      sourceChatID: this._memoryChatID,
      agentID: this._memoryAgentID,
      projectID: this._memoryProjectID,
      allowedScopes: this._memoryAllowedScopes,
    });
    if (commandResult.store) {
      this._memoryStore = commandResult.store;
      this._sendEvent("memoryUpdated", {
        action: commandResult.action,
        memory: commandResult.memory,
      });
    }
    return this._toolMessage({
      name: MEMORY_COMMAND_FUNCTION_ID,
      callID,
      content: commandResult.content,
      pluginUUID: MEMORY_PLUGIN_UUID,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams: typeof params == "string" ? tryParseJson(params) : params,
      },
    });
  } catch (error: any) {
    console.error("memory command error", error);
    return this._toolErrorMessage({
      name: MEMORY_COMMAND_FUNCTION_ID,
      callID,
      message: error.message || "Unable to run memory command.",
      pluginUUID: MEMORY_PLUGIN_UUID,
    });
  }
}
