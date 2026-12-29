import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import {
  runMemoryCommand,
  MEMORY_COMMAND_FUNCTION_ID,
  MEMORY_PLUGIN_UUID,
} from "../../../agents/MemoryCommandRuntime.ts";
import { tryParseJson } from "../../../../shared/utils/data.ts";

export async function memoryCmdHandler(
  generator: ModelResponseGenerator,
  { callID, params }: { callID: string; params: Record<string, any> },
) {
  try {
    const commandResult = runMemoryCommand({
      store: await generator._getMemoryStore(),
      params,
      scopes: generator._memoryScopes,
      sourceChatID: generator._memoryChatID,
      agentID: generator._memoryAgentID,
      projectID: generator._memoryProjectID,
      allowedScopes: generator._memoryAllowedScopes,
    });
    if (commandResult.store) {
      generator._memoryStore = commandResult.store;
      generator._sendEvent("memoryUpdated", {
        action: commandResult.action,
        memory: commandResult.memory,
      });
    }
    return generator._toolMessage({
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
    return generator._toolErrorMessage({
      name: MEMORY_COMMAND_FUNCTION_ID,
      callID,
      message: error.message || "Unable to run memory command.",
      pluginUUID: MEMORY_PLUGIN_UUID,
    });
  }
}
