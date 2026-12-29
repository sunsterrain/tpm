import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Agent, Message, Model, Plugin } from "../../../../shared/types";
import { getToolCallsFromMessage } from "../../conversation/messages.ts";
import { getPluginResponseData } from "../../../plugins/pluginExecution.ts";
import { PluginTimeoutError, UnsupportedPluginModelError } from "../ModelResponse.ts";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import {
  MEMORY_PLUGIN_UUID,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../../../agents/MemoryCommandRuntime.ts";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.ts";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.ts";
import {
  SKILL_PLUGIN_UUID,
  LOAD_SKILL_FUNCTION,
  READ_SKILL_RESOURCE_FUNCTION,
} from "../../../agents/skills.ts";
import { knowledgeBaseHandler } from "./knowledgeBaseHandler.ts";
import { knowledgeBaseChunksContentHandler } from "./knowledgeBaseChunksContentHandler.ts";
import { attachmentCmdHandler } from "./attachmentCmdHandler.ts";
import { toolboxHandler } from "./toolboxHandler.ts";
import { loadSkillHandler } from "./loadSkillHandler.ts";
import { readSkillResourceHandler } from "./readSkillResourceHandler.ts";
import { memoryCmdHandler } from "./memoryCmdHandler.ts";
import { pluginHandler } from "./pluginHandler.ts";

export async function checkAndExecuteTools(
  generator: ModelResponseGenerator,
  {
    message,
    plugins,
    agent,
    contextVariables,
    functionNamePluginMap,
    resources: { activeMessages, lastUserMessage, modelInfo },
  }: {
    message: Message;
    plugins: Plugin[];
    agent: Agent;
    contextVariables: Record<string, any>;
    functionNamePluginMap: Record<string, any>;
    resources: { activeMessages: any; lastUserMessage: any; modelInfo: Model };
  },
) {
  let setIntervalResult: any;
  const toolCallsFromMessage = getToolCallsFromMessage(message);
  class ToolAbortedError extends Error {}
  const promise = new Promise<any>((resolve, reject) => {
    setIntervalResult = setInterval(() => {
      if (generator.abortController.signal.aborted) {
        reject(new ToolAbortedError());
        clearInterval(setIntervalResult);
      }
    }, 200);
  });
  const timeoutPromise = new Promise<any>((resolve, reject) =>
    setTimeout(
      () =>
        reject(
          new PluginTimeoutError(
            `The plugins you are using are taking too long to respond (maximum ${Math.round(generator.pluginExecutionTimeout / 1000)} seconds). Please try again or contact support if the issue persists.`,
          ),
        ),
      generator.pluginExecutionTimeout,
    ),
  );
  try {
    const items = await Promise.race([
      promise,
      timeoutPromise,
      Promise.all(
        toolCallsFromMessage.map(async (item) => {
          if (modelInfo && !modelInfo.pluginSupported)
            throw new UnsupportedPluginModelError(
              "Plugins aren't supported for the current model. Select a compatible model to enable this feature.",
            );
          const toolArguments = item.function.arguments;
          const originalFuncName =
            functionNamePluginMap[item.function.name]?.originalFuncName || item.function.name;
          const pluginUUID = functionNamePluginMap[originalFuncName]?.pluginUUID;
          const executeTool = async () => {
            const plugin =
              pluginUUID && plugins.find((plugin: Plugin) => plugin.uuid === pluginUUID);
            if (!plugin) throw Error(`Handler for function ${originalFuncName} not found.`);
            const internalToolHandlers = {
              [SEARCH_KB_PLUGIN.uuid]: {
                [SEARCH_KB_PLUGIN.id]: knowledgeBaseHandler,
              },
              [READ_KB_DOCUMENT_PLUGIN.uuid]: {
                [READ_KB_DOCUMENT_PLUGIN.id]: knowledgeBaseChunksContentHandler,
              },
              [ATTACHMENTS_PLUGIN.uuid]: {
                [ATTACHMENTS_PLUGIN.id]: attachmentCmdHandler,
              },
              [TOOLBOX_PLUGIN.uuid]: Object.fromEntries(
                TOOLBOX_PLUGIN.pluginFunctions.map((pluginFunction) => [
                  pluginFunction.openaiSpec.name,
                  toolboxHandler,
                ]),
              ),
              [SKILL_PLUGIN_UUID]: {
                [LOAD_SKILL_FUNCTION]: loadSkillHandler,
                [READ_SKILL_RESOURCE_FUNCTION]: readSkillResourceHandler,
              },
              [MEMORY_PLUGIN_UUID]: {
                [MEMORY_COMMAND_FUNCTION_ID]: memoryCmdHandler,
              },
            };
            const toolHandler =
              (internalToolHandlers as Record<string, any>)[plugin.uuid]?.[originalFuncName] ||
              pluginHandler;
            if (
              generator.checkPluginUsageLimit &&
              !(await generator.checkPluginUsageLimit(pluginUUID))
            )
              return generator._toolErrorMessage({
                name: item.function.name,
                callID: item.id,
                message: `Error: Plugin "${plugin.title || plugin.id}" has reached its usage limit. Please try again later.`,
                pluginUUID: plugin.uuid,
              });
            const pluginFunctions = getPluginFunctions(plugin);
            const functionNames = pluginFunctions
              .map((pluginFunction) => pluginFunction.openaiSpec?.name)
              .filter(Boolean);
            const activeMessage = activeMessages.findLast(
              (activeMessage: any) =>
                activeMessage.role === "tool" &&
                activeMessage.pluginResponse &&
                !["respond_to_ai", "hidden"].includes(
                  activeMessage.pluginResponse.type || activeMessage.format,
                ) &&
                ((plugin.uuid && plugin.uuid === activeMessage.pluginUUID) ||
                  (!activeMessage.pluginUUID &&
                    [plugin.id, ...functionNames].includes(activeMessage.name))),
            );
            const matchingPluginFunction = pluginFunctions.find(
              (pluginFunction) =>
                pluginFunction.id === functionNamePluginMap[originalFuncName].pluginFunctionID,
            );
            return await toolHandler(generator, {
              callID: item.id,
              plugin,
              targetPluginFunction: matchingPluginFunction,
              name: originalFuncName,
              params: toolArguments,
              contextVariables,
              agent,
              modelInfo,
              resources: {
                lastUserMessage,
                previousRunOutput: getPluginResponseData(activeMessage),
              },
            });
          };
          const startedAt = Date.now();
          let toolResult = await executeTool();
          const now = Date.now();
          if (!(toolResult && typeof toolResult == "object")) {
            console.error(
              `Plugin (${item.function.name}) response is not valid:`,
              typeof toolResult,
            );
            toolResult = generator._toolErrorMessage({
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
                  startedAt,
                  finishedAt: now,
                },
              }
            : toolResult;
        }),
      ),
    ]);
    clearInterval(setIntervalResult);
    if (items.some((item: any) => item?.type === "wait_user_input"))
      return {
        state: "wait_user_input",
      };
    return {
      state: "executed",
      messages: items.filter(Boolean),
    };
  } catch (error) {
    if (error instanceof ToolAbortedError) {
      generator._sendEvent("toolAborted", null);
      return {
        state: "cancelled",
      };
    }
    throw error;
  }
}
