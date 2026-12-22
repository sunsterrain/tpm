import {
  resolveVariableDefaults,
  getPasswordVariableNames,
} from "../../Toolbox.jsx";
import {
  hasRequiredPluginSettings,
  tryParseJson,
  handlePluginFunctionPluginResponse,
} from "../../ChatUtilities.jsx";
import { runHTTPAction } from "../runHTTPAction.jsx";
import * as LodashMergeBinding from "lodash/merge";
import { isPublicUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import { ToolboxPayloads } from "../../ToolboxPayloads.jsx";
import {
  parseContentBlocksHTTPResponse,
  PluginMCPConnectionError,
  AuthenticationRequiredError,
  UuidUtilitiesApiBinding2,
  PluginOutputUploadError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
} from "../../ModelResponse.jsx";
import { BLOCK_SOURCE } from "../../ChatStorage.jsx";
import { getExtensionFromMimeType } from "../../attachments/AttachmentContentBuilders.jsx";
import { ATTACHMENT_REF_TYPE } from "../../chat/AttachmentReferenceResolver.jsx";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.jsx";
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
    let options,
      text,
      value = await this.getPluginSettingValuesByUUID(plugin.uuid),
      _ = {
        ...resolveVariableDefaults(value, plugin.userSettings || []),
        OAUTH_PLUGIN_ACCESS_TOKEN: "",
        USER_ID: contextVariables?.USER_ID,
        CHAT_ID: contextVariables?.CHAT_ID,
      },
      value2 = await this._getPluginOAuthToken(plugin);
    value2 && (_.OAUTH_PLUGIN_ACCESS_TOKEN = value2);
    let {
      implementationType,
      openaiSpec,
      httpAction,
      code,
      networkAccess = true,
      mcpDetails,
      mcpConnectionID,
    } = targetPluginFunction;
    if (implementationType === "http")
      try {
        if (
          !hasRequiredPluginSettings(plugin, {
            userPluginSettings: {
              [plugin.uuid]: value,
              [plugin.id]: value,
            },
          })
        )
          throw Error(
            `Missing required settings for plugin ${plugin.title}. Please set up the missing settings and try again.`,
          );
        let runHTTPActionResult = await runHTTPAction(
          httpAction,
          (0, LodashMergeBinding.default)(JSON.parse(params), _),
          {
            passwordVariableNames: getPasswordVariableNames(
              plugin.userSettings,
            ),
            preRunCheck: async (value3) => {
              if (!(await isPublicUrl(value3.url))) {
                console.error(
                  "error checking endpoint run plugins",
                  ToolboxPayloads(value3.url),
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
      } catch (error2) {
        console.error("plugin run error:", error2);
        options = {
          error: "Plugin Error: " + error2.message,
        };
      }
    else if (implementationType === "mcp") {
      let value3,
        value4,
        value5 = await this._getPluginMCPConnectorClient(plugin);
      try {
        value3 = JSON.parse(params);
      } catch (error2) {
        throw Error("Invalid JSON format for params: " + error2.message);
      }
      try {
        value4 = await value5.callTool({
          serverID:
            mcpDetails?.staticServerID || `${plugin.uuid}_${mcpDetails?.id}`,
          serverConfig:
            await this._getPluginFunctionMCPServerConfigWithVariables({
              plugin,
              pluginFunction: targetPluginFunction,
              contextVariables,
              oauthToken: value2,
            }),
          name,
          params: value3,
        });
      } catch (error2) {
        console.error("MCP plugin run error:", error2);
        throw new PluginMCPConnectionError(
          "MCP plugin run error: " + error2.message,
        );
      }
      options = {
        response: {
          content: await this._processMCPResponse({
            mcpResponse: value4,
            callID,
            pluginItem: plugin,
          }),
        },
      };
    } else if (implementationType === "mcp_http") {
      let value3, value4;
      try {
        value3 = JSON.parse(params);
      } catch (error2) {
        throw Error("Invalid JSON format for params: " + error2.message);
      }
      if (!this.getMCPClientWithLock)
        throw new PluginMCPConnectionError(
          "Remote MCP connection is not supported for this session",
        );
      try {
        value4 = await this.getMCPClientWithLock(
          mcpConnectionID,
          async (value5) =>
            await value5.runTool({
              name,
              params: value3,
            }),
        );
      } catch (error2) {
        if (error2 instanceof AuthenticationRequiredError)
          throw new PluginMCPConnectionError(
            `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
          );
        throw error2;
      }
      options = {
        response: {
          content: await this._processMCPResponse({
            mcpResponse: value4,
            callID,
            pluginItem: plugin,
          }),
        },
      };
    } else {
      if (!this.pluginRunner) throw Error("pluginRunner is not provided");
      if (typeof networkAccess != "boolean")
        throw Error("networkAccess must be a boolean.");
      let value3 = await this._processAuthorizedResourcesBeforeExposing({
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
      (plugin.permissions || []).includes("read_chat_attachments") &&
        (value3.attachments = await this._resolveAttachmentParamsForPlugin({
          parameters: openaiSpec?.parameters,
          params: tryParseJson(params),
          inlineContent: !networkAccess,
        }));
      options = await this.pluginRunner.runPlugin({
        id: callID,
        name: openaiSpec.name,
        code,
        params,
        userSettings: _,
        authorizedResources: value3,
        networkAccess,
        timeout: this.pluginExecutionTimeout,
      });
    }
    if (options.error) throw Error(options.error);
    let { outputType, response } = handlePluginFunctionPluginResponse({
        pluginFunction: targetPluginFunction,
        pluginResponse: options.response,
      }),
      text2 = outputType === "content_blocks" ? "respond_to_ai" : outputType;
    if (!text2)
      throw Error(
        "Plugin output type can't be determined. Please check the plugin configuration or contact the plugin's developer.",
      );
    let text3 = response === undefined ? "[Empty]" : response;
    if (text2 === "render_markdown")
      text = "The output has been rendered to the user in markdown format.";
    else if (text2 === "render_html")
      text = "The output has been rendered to the user in HTML format.";
    else if (text2 === "cards")
      text =
        "The tool output has already been displayed to the user directly below the tool call. Do NOT repeat, embed, or link the output again in your reply; only add a short comment if needed.";
    else if (text2 === "respond_to_ai") {
      if (implementationType === "mcp" || implementationType === "mcp_http") {
        text = response.content || [];
        text3 = undefined;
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
        text3 = undefined;
      } else {
        text =
          typeof response == "string"
            ? response
            : JSON.stringify(response, null, 2) || "";
        typeof response == "string" && (text3 = undefined);
      }
    } else text = "Error: Invalid output type";
    let items = [];
    if (
      text2 === "cards" &&
      (response.cards || []).filter(
        (item) =>
          item.type === "image" &&
          item.image?.url?.startsWith("data:image/") &&
          !item.image?.syncedAt,
      ).length
    )
      try {
        let mapped = response.cards.map((card) => {
            if (
              card.type !== "image" ||
              !card.image?.url?.startsWith("data:image/")
            )
              return card;
            let text4 =
                typeof card.image.filename == "string" &&
                card.image.filename.trim()
                  ? card.image.filename
                      .trim()
                      .replace(/[/\\]/g, "-")
                      .replace(/\.[a-z0-9]+$/i, "")
                  : "plugin-output-" + callID,
              lowerCased = card.image.url
                .split(";")[0]
                .split(":")[1]
                .trim()
                .toLowerCase(),
              extensionFromMimeType =
                getExtensionFromMimeType(lowerCased) ||
                lowerCased.split("/")[1];
            return {
              id: (0, UuidUtilitiesApiBinding2.f)(),
              type: "tm_image_file",
              metadata: {
                name: `${text4}.${extensionFromMimeType}`,
                type: lowerCased,
                alt: card.image.alt,
                base64: card.image.url,
              },
            };
          }),
          { blocks, records } = await this._saveOutputAttachments({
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
                  alt: records.find((record) => record.id === block.id)
                    ?.metadata?.alt,
                },
              }
            : block,
        );
        records.length &&
          (text += [
            "",
            "Files created by this call:",
            ...records.map(formatAttachmentDescription),
          ].join("\n"));
      } catch (error2) {
        console.error("plugin output upload error", error2);
        throw new PluginOutputUploadError(
          `Unable to save plugin output for "${plugin.title}": ${error2.message}`,
        );
      }
    return this._toolMessage({
      name,
      callID,
      content: text,
      pluginUUID: plugin.uuid,
      pluginResponse: {
        ...(text3 === undefined
          ? {}
          : {
              data: text3,
            }),
        options: null,
        type: text2,
        inputParams: tryParseJson(params),
        ...(items.length
          ? {
              files: items,
            }
          : {}),
      },
    });
  } catch (error2) {
    if (error2 instanceof PluginAuthRequiredError) {
      this._sendEvent(
        "pluginAuthRequired",
        toPluginAuthRequiredDescriptor(error2.plugin),
      );
      return {
        type: "wait_user_input",
      };
    }
    console.error("plugin run error:", error2);
    return this._toolErrorMessage({
      name: plugin.id,
      callID,
      message: `Error: ${error2.message}`,
      pluginUUID: plugin.uuid,
    });
  }
}
