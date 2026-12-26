import { getPasswordVariableNames } from "../../../plugins/Toolbox.js";
import { hasRequiredPluginSettings } from "../../../plugins/pluginDefinitions.js";
import { tryParseJson } from "../../../../shared/utils/data.js";
import { runHTTPAction } from "../runHTTPAction.js";
import merge from "lodash/merge";
import { isPublicUrl } from "../../../../shared/utils/PublicNetworkAddressValidation.js";
import { ToolboxPayloads } from "../../../plugins/ToolboxPayloads.js";
import {
  parseContentBlocksHTTPResponse,
  PluginMCPConnectionError,
  AuthenticationRequiredError,
} from "../ModelResponse.js";

function parseToolParams(params) {
  try {
    return JSON.parse(params);
  } catch (error) {
    throw Error("Invalid JSON format for params: " + error.message);
  }
}

/** The plugin is a web request. */
async function runHTTPPlugin(
  toolRunner,
  { plugin, targetPluginFunction, params, pluginSettingValues, pluginVariables },
) {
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
    const httpActionResult = await runHTTPAction(
      targetPluginFunction.httpAction,
      merge(JSON.parse(params), pluginVariables),
      {
        passwordVariableNames: getPasswordVariableNames(plugin.userSettings),
        preRunCheck: async (request) => {
          if (!(await isPublicUrl(request.url))) {
            console.error("error checking endpoint run plugins", ToolboxPayloads(request.url));
            throw Error("Invalid endpoint");
          }
        },
      },
    );
    return {
      response:
        targetPluginFunction.outputType === "content_blocks"
          ? parseContentBlocksHTTPResponse(httpActionResult)
          : httpActionResult,
    };
  } catch (error) {
    console.error("plugin run error:", error);
    return {
      error: "Plugin Error: " + error.message,
    };
  }
}

/** The plugin is an MCP server reached through the user's connector. */
async function runConnectorMCPPlugin(
  toolRunner,
  { callID, plugin, targetPluginFunction, name, params, contextVariables, oauthToken },
) {
  const { mcpDetails } = targetPluginFunction;
  let mcpResponse;
  const connectorClient = await toolRunner._getPluginMCPConnectorClient(plugin);
  const parsedParams = parseToolParams(params);
  try {
    mcpResponse = await connectorClient.callTool({
      serverID: mcpDetails?.staticServerID || `${plugin.uuid}_${mcpDetails?.id}`,
      serverConfig: await toolRunner._getPluginFunctionMCPServerConfigWithVariables({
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
    throw new PluginMCPConnectionError("MCP plugin run error: " + error.message);
  }
  return {
    response: {
      content: await toolRunner._processMCPResponse({
        mcpResponse,
        callID,
        pluginItem: plugin,
      }),
    },
  };
}

/** The plugin is an MCP server on the internet. */
async function runRemoteMCPPlugin(
  toolRunner,
  { callID, plugin, targetPluginFunction, name, params },
) {
  let mcpResponse;
  const parsedParams = parseToolParams(params);
  if (!toolRunner.getMCPClientWithLock)
    throw new PluginMCPConnectionError("Remote MCP connection is not supported for this session");
  try {
    mcpResponse = await toolRunner.getMCPClientWithLock(
      targetPluginFunction.mcpConnectionID,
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
  return {
    response: {
      content: await toolRunner._processMCPResponse({
        mcpResponse,
        callID,
        pluginItem: plugin,
      }),
    },
  };
}

/** The plugin is JavaScript that runs in the sandbox. */
async function runCodePlugin(
  toolRunner,
  { callID, plugin, targetPluginFunction, params, agent, pluginVariables, resources },
) {
  const { openaiSpec, code, networkAccess = true } = targetPluginFunction;
  const { lastUserMessage, previousRunOutput } = resources;
  const permissions = plugin.permissions || [];
  if (!toolRunner.pluginRunner) throw Error("pluginRunner is not provided");
  if (typeof networkAccess != "boolean") throw Error("networkAccess must be a boolean.");
  const authorizedResources = await toolRunner._processAuthorizedResourcesBeforeExposing({
    ...(permissions.includes("read_user_message")
      ? {
          userMessage: lastUserMessage,
        }
      : {}),
    previousRunOutput,
    ...(permissions.includes("read_active_agent")
      ? {
          agent: {
            id: agent.id,
            title: agent.title,
          },
        }
      : {}),
  });
  if (permissions.includes("read_chat_attachments")) {
    authorizedResources.attachments = await toolRunner._resolveAttachmentParamsForPlugin({
      parameters: openaiSpec?.parameters,
      params: tryParseJson(params),
      inlineContent: !networkAccess,
    });
  }
  return await toolRunner.pluginRunner.runPlugin({
    id: callID,
    name: openaiSpec.name,
    code,
    params,
    userSettings: pluginVariables,
    authorizedResources,
    networkAccess,
    timeout: toolRunner.pluginExecutionTimeout,
  });
}

const pluginRunners = {
  http: runHTTPPlugin,
  mcp: runConnectorMCPPlugin,
  mcp_http: runRemoteMCPPlugin,
};

/** Runs one function of a plugin and returns `{ response }` or `{ error }`. */
export function runPluginFunction(toolRunner, options) {
  const runPlugin = pluginRunners[options.targetPluginFunction.implementationType] ?? runCodePlugin;
  return runPlugin(toolRunner, options);
}
