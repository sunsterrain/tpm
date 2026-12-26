import { resolveVariableDefaults } from "../../../plugins/Toolbox.js";
import { resolvePluginOutput } from "../../../plugins/pluginExecution.js";
import { tryParseJson } from "../../../../shared/utils/data.js";
import {
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
} from "../ModelResponse.js";

import { runPluginFunction } from "./runPluginFunction.js";
import {
  describePluginOutput,
  hasImagesToSave,
  savePluginCardImages,
} from "./pluginOutput.js";

export async function pluginHandler({
  callID,
  plugin,
  targetPluginFunction,
  name,
  params,
  contextVariables,
  agent,
  resources,
}) {
  try {
    const pluginSettingValues = await this.getPluginSettingValuesByUUID(
      plugin.uuid,
    );
    const pluginVariables = {
      ...resolveVariableDefaults(
        pluginSettingValues,
        plugin.userSettings || [],
      ),
      OAUTH_PLUGIN_ACCESS_TOKEN: "",
      USER_ID: contextVariables?.USER_ID,
      CHAT_ID: contextVariables?.CHAT_ID,
    };
    const oauthToken = await this._getPluginOAuthToken(plugin);
    if (oauthToken) {
      pluginVariables.OAUTH_PLUGIN_ACCESS_TOKEN = oauthToken;
    }
    const pluginResult = await runPluginFunction(this, {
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
    const resolvedOutputType =
      outputType === "content_blocks" ? "respond_to_ai" : outputType;
    if (!resolvedOutputType)
      throw Error(
        "Plugin output type can't be determined. Please check the plugin configuration or contact the plugin's developer.",
      );
    const { text, responseText } = await describePluginOutput(this, {
      response,
      outputType,
      resolvedOutputType,
      implementationType: targetPluginFunction.implementationType,
      plugin,
      callID,
    });
    const savedFilesText =
      resolvedOutputType === "cards" && hasImagesToSave(response.cards)
        ? await savePluginCardImages(this, { response, plugin, callID })
        : "";
    return this._toolMessage({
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
  } catch (error) {
    if (error instanceof PluginAuthRequiredError) {
      this._sendEvent(
        "pluginAuthRequired",
        toPluginAuthRequiredDescriptor(error.plugin),
      );
      return {
        type: "wait_user_input",
      };
    }
    console.error("plugin run error:", error);
    return this._toolErrorMessage({
      name: plugin.id,
      callID,
      message: `Error: ${error.message}`,
      pluginUUID: plugin.uuid,
    });
  }
}
