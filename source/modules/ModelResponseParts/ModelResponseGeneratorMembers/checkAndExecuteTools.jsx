import {
  getToolCallsFromMessage,
  o_ as ChatUtilities_o_,
} from "../../ChatUtilities.jsx";
import {
  PluginTimeoutError,
  UnsupportedPluginModelError,
} from "../../ModelResponse.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../state/ApplicationConstants.jsx";
import {
  MEMORY_PLUGIN_UUID,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../../agents/MemoryCommandRuntime.jsx";
import { getPluginFunctions } from "../../ChatStorage.jsx";
import { TOOLBOX_PLUGIN } from "../../Toolbox.jsx";
import {
  SKILL_PLUGIN_UUID,
  LOAD_SKILL_FUNCTION,
  READ_SKILL_RESOURCE_FUNCTION,
} from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export async function checkAndExecuteTools({
  message,
  plugins,
  agent,
  contextVariables,
  functionNamePluginMap,
  resources: { activeMessages, lastUserMessage, modelInfo },
}) {
  let setIntervalResult,
    toolCallsFromMessage = getToolCallsFromMessage(message);
  class f extends Error {}
  let promise = new Promise((resolve, reject) => {
      setIntervalResult = setInterval(() => {
        if (this.abortController.signal.aborted) {
          reject(new f());
          clearInterval(setIntervalResult);
        }
      }, 200);
    }),
    _ = new Promise((resolve, reject) =>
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
    let items = await Promise.race([
      promise,
      _,
      Promise.all(
        toolCallsFromMessage.map(async (item) => {
          if (modelInfo && !modelInfo.pluginSupported)
            throw new UnsupportedPluginModelError(
              "Plugins aren't supported for the current model. Select a compatible model to enable this feature.",
            );
          let arguments2 = item.function.arguments,
            originalFuncName =
              functionNamePluginMap[item.function.name]?.originalFuncName ||
              item.function.name,
            pluginUUID = functionNamePluginMap[originalFuncName]?.pluginUUID,
            callback = async () => {
              let value =
                pluginUUID &&
                plugins.find((plugin) => plugin.uuid === pluginUUID);
              if (!value)
                throw Error(
                  `Handler for function ${originalFuncName} not found.`,
                );
              let _ = {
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
                    [READ_SKILL_RESOURCE_FUNCTION]:
                      this._readSkillResourceHandler,
                  },
                  [MEMORY_PLUGIN_UUID]: {
                    [MEMORY_COMMAND_FUNCTION_ID]: this._memoryCmdHandler,
                  },
                },
                callback2 =
                  _[value.uuid]?.[originalFuncName] || this._pluginHandler;
              if (
                this.checkPluginUsageLimit &&
                !(await this.checkPluginUsageLimit(pluginUUID))
              )
                return this._toolErrorMessage({
                  name: item.function.name,
                  callID: item.id,
                  message: `Error: Plugin "${value.title || value.id}" has reached its usage limit. Please try again later.`,
                  pluginUUID: value.uuid,
                });
              let pluginFunctions = getPluginFunctions(value),
                filtered = pluginFunctions
                  .map((pluginFunction) => pluginFunction.openaiSpec?.name)
                  .filter(Boolean),
                value2 = activeMessages.findLast(
                  (activeMessage) =>
                    activeMessage.role === "tool" &&
                    activeMessage.pluginResponse &&
                    !["respond_to_ai", "hidden"].includes(
                      activeMessage.pluginResponse.type || activeMessage.format,
                    ) &&
                    ((value.uuid && value.uuid === activeMessage.pluginUUID) ||
                      (!activeMessage.pluginUUID &&
                        [value.id, ...filtered].includes(activeMessage.name))),
                ),
                found = pluginFunctions.find(
                  (pluginFunction) =>
                    pluginFunction.id ===
                    functionNamePluginMap[originalFuncName].pluginFunctionID,
                );
              return await callback2({
                callID: item.id,
                plugin: value,
                targetPluginFunction: found,
                name: originalFuncName,
                params: arguments2,
                contextVariables,
                agent,
                modelInfo,
                resources: {
                  lastUserMessage,
                  previousRunOutput: ChatUtilities_o_(value2),
                },
              });
            },
            _ = Date.now(),
            object = await callback(),
            now = Date.now();
          return ((object && typeof object == "object") ||
            (console.error(
              `Plugin (${item.function.name}) response is not valid:`,
              typeof object,
            ),
            (object = this._toolErrorMessage({
              name: item.function.name,
              callID: item.id,
              message: "Error: Plugin response is not valid",
              pluginUUID: pluginUUID,
            }))),
          object.type === "tool-response")
            ? {
                ...object,
                toolExecution: {
                  startedAt: _,
                  finishedAt: now,
                },
              }
            : object;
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
  } catch (error2) {
    if (error2 instanceof f) {
      this._sendEvent("toolAborted", null);
      return {
        state: "cancelled",
      };
    }
    throw error2;
  }
}
