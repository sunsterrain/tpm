import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Agent, Plugin, PluginFunction } from "../../../../shared/types";
import { resolveVariableDefaults } from "../../../plugins/Toolbox.ts";
import { resolvePluginOutput } from "../../../plugins/pluginExecution.ts";
import { tryParseJson } from "../../../../shared/utils/data.ts";
import { PluginAuthRequiredError, toPluginAuthRequiredDescriptor } from "../ModelResponse.ts";

import { runPluginFunction } from "./runPluginFunction.ts";
import { describePluginOutput, hasImagesToSave, savePluginCardImages } from "./pluginOutput.ts";

export async function pluginHandler(
  generator: ModelResponseGenerator,
  {
    callID,
    plugin,
    targetPluginFunction,
    name,
    params,
    contextVariables,
    agent,
    resources,
  }: {
    callID: string;
    plugin: Plugin;
    targetPluginFunction: PluginFunction;
    name: string;
    params: string;
    contextVariables: Record<string, any>;
    agent: Agent;
    resources: any;
  },
) {
  try {
    const pluginSettingValues = await generator.getPluginSettingValuesByUUID!(plugin.uuid);
    const pluginVariables = {
      ...resolveVariableDefaults(pluginSettingValues, plugin.userSettings || []),
      OAUTH_PLUGIN_ACCESS_TOKEN: "",
      USER_ID: contextVariables?.USER_ID,
      CHAT_ID: contextVariables?.CHAT_ID,
    };
    const oauthToken = await generator._getPluginOAuthToken(plugin);
    if (oauthToken) {
      pluginVariables.OAUTH_PLUGIN_ACCESS_TOKEN = oauthToken;
    }
    const pluginResult = await runPluginFunction(generator, {
      callID,
      plugin,
      targetPluginFunction,
      name,
      params,
      contextVariables,
      agent,
      oauthToken,
      pluginSettingValues,
      pluginVariables,
      resources,
    });
    if (pluginResult.error) throw Error(pluginResult.error);
    const { outputType, response } = resolvePluginOutput({
      pluginFunction: targetPluginFunction,
      pluginResponse: pluginResult.response,
    });
    const resolvedOutputType = outputType === "content_blocks" ? "respond_to_ai" : outputType;
    if (!resolvedOutputType)
      throw Error(
        "Plugin output type can't be determined. Please check the plugin configuration or contact the plugin's developer.",
      );
    const { text, responseText } = await describePluginOutput(generator, {
      response,
      outputType,
      resolvedOutputType,
      implementationType: targetPluginFunction.implementationType,
      plugin,
      callID,
    });
    const savedFilesText =
      resolvedOutputType === "cards" && hasImagesToSave(response.cards)
        ? await savePluginCardImages(generator, { response, plugin, callID })
        : "";
    return generator._toolMessage({
      name,
      callID,
      content: savedFilesText ? text + savedFilesText : text,
      pluginUUID: plugin.uuid,
      pluginResponse: {
        ...(responseText === undefined
          ? {}
          : {
              data: responseText,
            }),
        options: null,
        type: resolvedOutputType,
        inputParams: tryParseJson(params),
      },
    });
  } catch (error: any) {
    if (error instanceof PluginAuthRequiredError) {
      generator._sendEvent("pluginAuthRequired", toPluginAuthRequiredDescriptor(error.plugin));
      return {
        type: "wait_user_input",
      };
    }
    console.error("plugin run error:", error);
    return generator._toolErrorMessage({
      name: plugin.id,
      callID,
      message: `Error: ${error.message}`,
      pluginUUID: plugin.uuid,
    });
  }
}
