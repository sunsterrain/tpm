import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Plugin } from "../../../../shared/types";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.ts";
import { PluginMCPConnectionError, AuthenticationRequiredError } from "../ModelResponse.ts";

export async function extractFunctionsFromPlugin(
  generator: ModelResponseGenerator,
  { plugin, contextVariables }: { plugin: Plugin; contextVariables?: Record<string, any> },
) {
  return (
    await Promise.all(
      getPluginFunctions(plugin).map(async (pluginFunction) => {
        if (
          pluginFunction.implementationType === "http" ||
          pluginFunction.implementationType === "javascript" ||
          pluginFunction.implementationType === "tm_internal" ||
          !pluginFunction.implementationType
        ) {
          if (!pluginFunction.openaiSpec)
            throw Error(`Plugin function missing openaiSpec: ${plugin.title}`);
          return {
            id: pluginFunction.id,
            extractedOpenaiSpecs: [pluginFunction.openaiSpec],
          };
        }
        if (pluginFunction.implementationType === "mcp_http") {
          let items;
          if (!generator.getMCPClientWithLock)
            throw new PluginMCPConnectionError(
              "Remote MCP connection is not supported for this session",
            );
          try {
            items = await generator.cacheController!({
              cacheKey: `plugin-tool-list-${plugin.id}-${contextVariables?.chatID}`,
              cacheGroup: "plugin-tool-list",
              fn: () =>
                generator.getMCPClientWithLock!(
                  plugin.id,
                  async (client: any) => await client.getTools(),
                ),
              expireInSeconds: 300,
            });
          } catch (error) {
            if (error instanceof AuthenticationRequiredError)
              throw new PluginMCPConnectionError(
                `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
              );
            throw error;
          }
          return {
            id: pluginFunction.id,
            name: pluginFunction.name,
            extractedOpenaiSpecs: items
              .filter(
                (tool: any) =>
                  !pluginFunction.disabledToolNames?.length ||
                  !pluginFunction.disabledToolNames.includes(tool.name),
              )
              .map((tool: any) => ({
                name: tool.name,
                parameters: tool.inputSchema,
                description: tool.description,
                annotations: tool.annotations,
              })),
          };
        }
        if (pluginFunction.implementationType === "mcp") {
          let items;
          const connectorClient = await generator._getPluginMCPConnectorClient(plugin);
          const oauthToken = await generator._getPluginOAuthToken(plugin);
          try {
            items = await connectorClient.getTools({
              serverID:
                pluginFunction.mcpDetails?.staticServerID ||
                `${plugin.uuid}_${pluginFunction.mcpDetails?.id}`,
              serverConfig: await generator._getPluginFunctionMCPServerConfigWithVariables({
                plugin,
                pluginFunction,
                contextVariables: contextVariables!,
                oauthToken,
              }),
            });
          } catch (error) {
            console.error("Error getting functions from plugin:", plugin.id, plugin.title, error);
            throw new PluginMCPConnectionError(
              `Plugin Error: unable to connect to MCP server. Please check your MCP servers connection and try again. (${plugin.title})`,
            );
          }
          if (!items.length)
            throw new PluginMCPConnectionError(
              `Plugin Error: MCP server returned no results, please restart the MCP server and keep it running to use MCP tools. (${plugin.title})`,
            );
          return {
            id: pluginFunction.id,
            extractedOpenaiSpecs: items.map((tool: any) => ({
              name: tool.name,
              parameters: tool.inputSchema,
              description: tool.description,
              annotations: tool.annotations,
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
