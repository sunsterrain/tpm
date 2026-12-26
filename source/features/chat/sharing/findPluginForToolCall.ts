import type { Plugin, ToolCall } from "../../../shared/types";
/** The plugin a tool call belongs to: by its own id, or by the function name it calls. */
export function findPluginForToolCall(plugins: Plugin[], toolCall: ToolCall) {
  if (toolCall.pluginUUID)
    return plugins.find((plugin: Plugin) => plugin.uuid === toolCall.pluginUUID);
  if (!toolCall.function) return undefined;
  const functionName = toolCall.function.name;
  return plugins.find((plugin: Plugin) =>
    Array.isArray(plugin.mcpDetails?.tools)
      ? plugin.mcpDetails.tools.some((tool: any) => tool === functionName)
      : plugin.id === functionName,
  );
}
