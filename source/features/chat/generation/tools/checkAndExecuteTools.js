import { getToolCallsFromMessage } from "../../conversation/messages.js";
import { getPluginResponseData } from "../../../plugins/pluginExecution.js";
import {
  PluginTimeoutError,
  UnsupportedPluginModelError,
} from "../ModelResponse.js";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.js";
import {
  MEMORY_PLUGIN_UUID,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../../../agents/MemoryCommandRuntime.js";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.jsx";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.js";
import {
  SKILL_PLUGIN_UUID,
  LOAD_SKILL_FUNCTION,
  READ_SKILL_RESOURCE_FUNCTION,
} from "../../../agents/skills.js";

export async function checkAndExecuteTools({
  message,
  plugins,
  agent,
  contextVariables,
  functionNamePluginMap,
  resources: { activeMessages, lastUserMessage, modelInfo },
}) {
  let setIntervalResult;
  const toolCallsFromMessage = getToolCallsFromMessage(message);
  class f extends Error {}
  const promise = new Promise((resolve, reject) => {
    setIntervalResult = setInterval(() => {
      if (this.abortController.signal.aborted) {
        reject(new f());
        clearInterval(setIntervalResult);
      }
    }, 200);
  });
  const _ = new Promise((resolve, reject) =>
    setTimeout(
      () =>
        reject(
          new PluginTimeoutError(
            `The plugins you are using are taking too long to respond (maximum ${Math.round(this.pluginExecutionTimeout / 1e3)} seconds). Please try again or contact support if the issue persists.`,
          ),
        ),
      this.pluginExecutionTimeout,
    ),
  );
  try {
    const items = await Promise.race([
      promise,
      _,
      Promise.all(
        toolCallsFromMessage.map(async (item) => {
          if (modelInfo && !modelInfo.pluginSupported)
            throw new UnsupportedPluginModelError(
              "Plugins aren't supported for the current model. Select a compatible model to enable this feature.",
            );
          const arguments2 = item.function.arguments;
          const originalFuncName =
            functionNamePluginMap[item.function.name]?.originalFuncName ||
            item.function.name;
          const pluginUUID =
            functionNamePluginMap[originalFuncName]?.pluginUUID;
          const executeTool = async () => {
            const plugin =
              pluginUUID &&
              plugins.find((plugin) => plugin.uuid === pluginUUID);
            if (!plugin)
              throw Error(
                `Handler for function ${originalFuncName} not found.`,
              );
            const _ = {
              [SEARCH_KB_PLUGIN.uuid]: {
                [SEARCH_KB_PLUGIN.id]: this._knowledgeBaseHandler,
              },
              [READ_KB_DOCUMENT_PLUGIN.uuid]: {
                [READ_KB_DOCUMENT_PLUGIN.id]:
                  this._knowledgeBaseChunksContentHandler,
              },
              [ATTACHMENTS_PLUGIN.uuid]: {
                [ATTACHMENTS_PLUGIN.id]: this._attachmentCmdHandler,
              },
              [TOOLBOX_PLUGIN.uuid]: Object.fromEntries(
                TOOLBOX_PLUGIN.pluginFunctions.map((pluginFunction) => [
                  pluginFunction.openaiSpec.name,
                  this._toolboxHandler,
                ]),
              ),
              [SKILL_PLUGIN_UUID]: {
                [LOAD_SKILL_FUNCTION]: this._loadSkillHandler,
                [READ_SKILL_RESOURCE_FUNCTION]: this._readSkillResourceHandler,
              },
              [MEMORY_PLUGIN_UUID]: {
                [MEMORY_COMMAND_FUNCTION_ID]: this._memoryCmdHandler,
              },
            };
            const toolHandler =
              _[plugin.uuid]?.[originalFuncName] || this._pluginHandler;
            if (
              this.checkPluginUsageLimit &&
              !(await this.checkPluginUsageLimit(pluginUUID))
            )
              return this._toolErrorMessage({
                name: item.function.name,
                callID: item.id,
                message: `Error: Plugin "${plugin.title || plugin.id}" has reached its usage limit. Please try again later.`,
                pluginUUID: plugin.uuid,
              });
            const pluginFunctions = getPluginFunctions(plugin);
            const filtered = pluginFunctions
              .map((pluginFunction) => pluginFunction.openaiSpec?.name)
              .filter(Boolean);
            const activeMessage = activeMessages.findLast(
              (activeMessage) =>
                activeMessage.role === "tool" &&
                activeMessage.pluginResponse &&
                !["respond_to_ai", "hidden"].includes(
                  activeMessage.pluginResponse.type || activeMessage.format,
                ) &&
                ((plugin.uuid && plugin.uuid === activeMessage.pluginUUID) ||
                  (!activeMessage.pluginUUID &&
                    [plugin.id, ...filtered].includes(activeMessage.name))),
            );
            const found = pluginFunctions.find(
              (pluginFunction) =>
                pluginFunction.id ===
                functionNamePluginMap[originalFuncName].pluginFunctionID,
            );
            return await toolHandler({
              callID: item.id,
              plugin,
              targetPluginFunction: found,
              name: originalFuncName,
              params: arguments2,
              contextVariables,
              agent,
              modelInfo,
              resources: {
                lastUserMessage,
                previousRunOutput: getPluginResponseData(activeMessage),
              },
            });
          };
          const _ = Date.now();
          let toolResult = await executeTool();
          const now = Date.now();
          if (!(toolResult && typeof toolResult == "object")) {
            console.error(
              `Plugin (${item.function.name}) response is not valid:`,
              typeof toolResult,
            );
            toolResult = this._toolErrorMessage({
              name: item.function.name,
              callID: item.id,
              message: "Error: Plugin response is not valid",
              pluginUUID,
            });
          }
          return toolResult.type === "tool-response"
            ? {
                ...toolResult,
                toolExecution: {
                  startedAt: _,
                  finishedAt: now,
                },
              }
            : toolResult;
        }),
      ),
    ]);
    clearInterval(setIntervalResult);
    if (items.some((item) => item?.type === "wait_user_input"))
      return {
        state: "wait_user_input",
      };
    return {
      state: "executed",
      messages: items.filter(Boolean),
    };
  } catch (error) {
    if (error instanceof f) {
      this._sendEvent("toolAborted", null);
      return {
        state: "cancelled",
      };
    }
    throw error;
  }
}
