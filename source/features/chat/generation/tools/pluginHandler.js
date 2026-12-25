import {
  resolveVariableDefaults,
  getPasswordVariableNames,
} from "../../../plugins/Toolbox.js";
import { hasRequiredPluginSettings } from "../../../plugins/pluginDefinitions.js";
import { resolvePluginOutput } from "../../../plugins/pluginExecution.js";
import { tryParseJson } from "../../../../shared/utils/data.js";
import { runHTTPAction } from "../runHTTPAction.js";
import merge from "lodash/merge";
import { isPublicUrl } from "../../../../shared/utils/PublicNetworkAddressValidation.js";
import { ToolboxPayloads } from "../../../plugins/ToolboxPayloads.js";
import {
  parseContentBlocksHTTPResponse,
  PluginMCPConnectionError,
  AuthenticationRequiredError,
  PluginOutputUploadError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
} from "../ModelResponse.js";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.js";
import { getExtensionFromMimeType } from "../../../attachments/AttachmentContentBuilders.js";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.js";
import { formatAttachmentDescription } from "../../../attachments/AttachmentPromptFormatter.js";
import { v4 as uuidv4 } from "uuid";

export async function pluginHandler({
  callID,
  plugin,
  targetPluginFunction,
  name,
  params,
  contextVariables,
  agent,
  resources: { lastUserMessage, previousRunOutput },
}) {
  try {
    let options;
    let text;
    const pluginSettingValues = await this.getPluginSettingValuesByUUID(
      plugin.uuid,
    );
    const _ = {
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
      _.OAUTH_PLUGIN_ACCESS_TOKEN = oauthToken;
    }
    const {
      implementationType,
      openaiSpec,
      httpAction,
      code,
      networkAccess = true,
      mcpDetails,
      mcpConnectionID,
    } = targetPluginFunction;
    if (implementationType === "http") {
      try {
        if (
          !hasRequiredPluginSettings(plugin, {
            userPluginSettings: {
              [plugin.uuid]: pluginSettingValues,
              [plugin.id]: pluginSettingValues,
            },
          })
        )
          throw Error(
            `Missing required settings for plugin ${plugin.title}. Please set up the missing settings and try again.`,
          );
        const runHTTPActionResult = await runHTTPAction(
          httpAction,
          merge(JSON.parse(params), _),
          {
            passwordVariableNames: getPasswordVariableNames(
              plugin.userSettings,
            ),
            preRunCheck: async (request) => {
              if (!(await isPublicUrl(request.url))) {
                console.error(
                  "error checking endpoint run plugins",
                  ToolboxPayloads(request.url),
                );
                throw Error("Invalid endpoint");
              }
            },
          },
        );
        options = {
          response:
            targetPluginFunction.outputType === "content_blocks"
              ? parseContentBlocksHTTPResponse(runHTTPActionResult)
              : runHTTPActionResult,
        };
      } catch (error) {
        console.error("plugin run error:", error);
        options = {
          error: "Plugin Error: " + error.message,
        };
      }
    } else if (implementationType === "mcp") {
      let parsedParams;
      let mcpResponse;
      const connectorClient = await this._getPluginMCPConnectorClient(plugin);
      try {
        parsedParams = JSON.parse(params);
      } catch (error) {
        throw Error("Invalid JSON format for params: " + error.message);
      }
      try {
        mcpResponse = await connectorClient.callTool({
          serverID:
            mcpDetails?.staticServerID || `${plugin.uuid}_${mcpDetails?.id}`,
          serverConfig:
            await this._getPluginFunctionMCPServerConfigWithVariables({
              plugin,
              pluginFunction: targetPluginFunction,
              contextVariables,
              oauthToken,
            }),
          name,
          params: parsedParams,
        });
      } catch (error) {
        console.error("MCP plugin run error:", error);
        throw new PluginMCPConnectionError(
          "MCP plugin run error: " + error.message,
        );
      }
      options = {
        response: {
          content: await this._processMCPResponse({
            mcpResponse,
            callID,
            pluginItem: plugin,
          }),
        },
      };
    } else if (implementationType === "mcp_http") {
      let parsedParams;
      let mcpResponse;
      try {
        parsedParams = JSON.parse(params);
      } catch (error) {
        throw Error("Invalid JSON format for params: " + error.message);
      }
      if (!this.getMCPClientWithLock)
        throw new PluginMCPConnectionError(
          "Remote MCP connection is not supported for this session",
        );
      try {
        mcpResponse = await this.getMCPClientWithLock(
          mcpConnectionID,
          async (mcpClient) =>
            await mcpClient.runTool({
              name,
              params: parsedParams,
            }),
        );
      } catch (error) {
        if (error instanceof AuthenticationRequiredError)
          throw new PluginMCPConnectionError(
            `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
          );
        throw error;
      }
      options = {
        response: {
          content: await this._processMCPResponse({
            mcpResponse,
            callID,
            pluginItem: plugin,
          }),
        },
      };
    } else {
      if (!this.pluginRunner) throw Error("pluginRunner is not provided");
      if (typeof networkAccess != "boolean")
        throw Error("networkAccess must be a boolean.");
      const authorizedResources =
        await this._processAuthorizedResourcesBeforeExposing({
          ...((plugin.permissions || []).includes("read_user_message")
            ? {
                userMessage: lastUserMessage,
              }
            : {}),
          previousRunOutput,
          ...((plugin.permissions || []).includes("read_active_agent")
            ? {
                agent: {
                  id: agent.id,
                  title: agent.title,
                },
              }
            : {}),
        });
      if ((plugin.permissions || []).includes("read_chat_attachments")) {
        authorizedResources.attachments =
          await this._resolveAttachmentParamsForPlugin({
            parameters: openaiSpec?.parameters,
            params: tryParseJson(params),
            inlineContent: !networkAccess,
          });
      }
      options = await this.pluginRunner.runPlugin({
        id: callID,
        name: openaiSpec.name,
        code,
        params,
        userSettings: _,
        authorizedResources,
        networkAccess,
        timeout: this.pluginExecutionTimeout,
      });
    }
    if (options.error) throw Error(options.error);
    const { outputType, response } = resolvePluginOutput({
      pluginFunction: targetPluginFunction,
      pluginResponse: options.response,
    });
    const outputType2 =
      outputType === "content_blocks" ? "respond_to_ai" : outputType;
    if (!outputType2)
      throw Error(
        "Plugin output type can't be determined. Please check the plugin configuration or contact the plugin's developer.",
      );
    let response2 = response === undefined ? "[Empty]" : response;
    if (outputType2 === "render_markdown")
      text = "The output has been rendered to the user in markdown format.";
    else if (outputType2 === "render_html")
      text = "The output has been rendered to the user in HTML format.";
    else if (outputType2 === "cards")
      text =
        "The tool output has already been displayed to the user directly below the tool call. Do NOT repeat, embed, or link the output again in your reply; only add a short comment if needed.";
    else if (outputType2 === "respond_to_ai") {
      if (implementationType === "mcp" || implementationType === "mcp_http") {
        text = response.content || [];
        response2 = undefined;
      } else if (outputType === "content_blocks") {
        if (
          !Array.isArray(response?.content) ||
          response.content.some((item) => !item || typeof item.type != "string")
        )
          throw Error(
            "Structured output must be an object with a content array of blocks, each with a type.",
          );
        text = await this._processToolContentBlocks({
          content: response.content,
          callID,
          pluginItem: plugin,
          source: {
            kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
            pluginUUID: plugin.uuid,
            pluginTitle: plugin.title,
            toolCallID: callID,
          },
        });
        response2 = undefined;
      } else {
        text =
          typeof response == "string"
            ? response
            : JSON.stringify(response, null, 2) || "";
        if (typeof response == "string") {
          response2 = undefined;
        }
      }
    } else text = "Error: Invalid output type";
    const items = [];
    if (
      outputType2 === "cards" &&
      (response.cards || []).filter(
        (card) =>
          card.type === "image" &&
          card.image?.url?.startsWith("data:image/") &&
          !card.image?.syncedAt,
      ).length
    ) {
      try {
        const mapped = response.cards.map((card) => {
          if (
            card.type !== "image" ||
            !card.image?.url?.startsWith("data:image/")
          )
            return card;
          const imageName =
            typeof card.image.filename == "string" && card.image.filename.trim()
              ? card.image.filename
                  .trim()
                  .replace(/[/\\]/g, "-")
                  .replace(/\.[a-z0-9]+$/i, "")
              : "plugin-output-" + callID;
          const lowerCased = card.image.url
            .split(";")[0]
            .split(":")[1]
            .trim()
            .toLowerCase();
          const extensionFromMimeType =
            getExtensionFromMimeType(lowerCased) || lowerCased.split("/")[1];
          return {
            id: uuidv4(),
            type: "tm_image_file",
            metadata: {
              name: `${imageName}.${extensionFromMimeType}`,
              type: lowerCased,
              alt: card.image.alt,
              base64: card.image.url,
            },
          };
        });
        const { blocks, records } = await this._saveOutputAttachments({
          blocks: mapped,
          source: {
            kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
            pluginUUID: plugin.uuid,
            pluginTitle: plugin.title,
            toolCallID: callID,
          },
        });
        response.cards = blocks.map((block) =>
          block.type === ATTACHMENT_REF_TYPE
            ? {
                ...block,
                image: {
                  alt: records.find(
                    (attachmentRecord) => attachmentRecord.id === block.id,
                  )?.metadata?.alt,
                },
              }
            : block,
        );
        if (records.length) {
          text += [
            "",
            "Files created by this call:",
            ...records.map(formatAttachmentDescription),
          ].join("\n");
        }
      } catch (error) {
        console.error("plugin output upload error", error);
        throw new PluginOutputUploadError(
          `Unable to save plugin output for "${plugin.title}": ${error.message}`,
        );
      }
    }
    return this._toolMessage({
      name,
      callID,
      content: text,
      pluginUUID: plugin.uuid,
      pluginResponse: {
        ...(response2 === undefined
          ? {}
          : {
              data: response2,
            }),
        options: null,
        type: outputType2,
        inputParams: tryParseJson(params),
        ...(items.length
          ? {
              files: items,
            }
          : {}),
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
