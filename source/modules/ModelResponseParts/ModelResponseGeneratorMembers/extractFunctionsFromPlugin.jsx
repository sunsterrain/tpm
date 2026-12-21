import { getPluginFunctions } from "../../ChatStorage.jsx";
import {
  PluginMCPConnectionError,
  AuthenticationRequiredError,
} from "../../ModelResponse.jsx";
export async function extractFunctionsFromPlugin({ plugin, contextVariables }) {
  return (
    await Promise.all(
      getPluginFunctions(plugin).map(async (item) => {
        if (
          "http" === item.implementationType ||
          "javascript" === item.implementationType ||
          "tm_internal" === item.implementationType ||
          !item.implementationType
        ) {
          if (!item.openaiSpec)
            throw Error(`Plugin function missing openaiSpec: ${plugin.title}`);
          return {
            id: item.id,
            extractedOpenaiSpecs: [item.openaiSpec],
          };
        }
        if ("mcp_http" === item.implementationType) {
          let items;
          if (!this.getMCPClientWithLock)
            throw new PluginMCPConnectionError(
              "Remote MCP connection is not supported for this session",
            );
          try {
            items = await this.cacheController({
              cacheKey: `plugin-tool-list-${plugin.id}-${contextVariables?.chatID}`,
              cacheGroup: "plugin-tool-list",
              fn: () =>
                this.getMCPClientWithLock(
                  plugin.id,
                  async (value) => await value.getTools(),
                ),
              expireInSeconds: 300,
            });
          } catch (error2) {
            if (error2 instanceof AuthenticationRequiredError)
              throw new PluginMCPConnectionError(
                `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
              );
            throw error2;
          }
          return {
            id: item.id,
            name: item.name,
            extractedOpenaiSpecs: items
              .filter(
                (item2) =>
                  !item.disabledToolNames?.length ||
                  !item.disabledToolNames.includes(item2.name),
              )
              .map((item2) => ({
                name: item2.name,
                parameters: item2.inputSchema,
                description: item2.description,
                annotations: item2.annotations,
              })),
          };
        }
        if ("mcp" === item.implementationType) {
          let items,
            value = await this._getPluginMCPConnectorClient(plugin),
            value2 = await this._getPluginOAuthToken(plugin);
          try {
            items = await value.getTools({
              serverID:
                item.mcpDetails?.staticServerID ||
                `${plugin.uuid}_${item.mcpDetails?.id}`,
              serverConfig:
                await this._getPluginFunctionMCPServerConfigWithVariables({
                  plugin,
                  pluginFunction: item,
                  contextVariables,
                  oauthToken: value2,
                }),
            });
          } catch (error2) {
            console.error(
              "Error getting functions from plugin:",
              plugin.id,
              plugin.title,
              error2,
            );
            throw new PluginMCPConnectionError(
              `Plugin Error: unable to connect to MCP server. Please check your MCP servers connection and try again. (${plugin.title})`,
            );
          }
          if (!items.length)
            throw new PluginMCPConnectionError(
              `Plugin Error: MCP server returned no results, please restart the MCP server and keep it running to use MCP tools. (${plugin.title})`,
            );
          return {
            id: item.id,
            extractedOpenaiSpecs: items.map((item2) => ({
              name: item2.name,
              parameters: item2.inputSchema,
              description: item2.description,
              annotations: item2.annotations,
            })),
          };
        }
        throw Error(
          `Unsupported plugin implementation type "${plugin.implementationType}" (${plugin.title} / ${plugin.id})`,
        );
      }),
    )
  ).flat();
}
