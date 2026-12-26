/** The plugin a tool call belongs to: by its own id, or by the function name it calls. */
export function findPluginForToolCall(plugins, toolCall) {
  if (toolCall.pluginUUID) return plugins.find((plugin) => plugin.uuid === toolCall.pluginUUID);
  if (!toolCall.function) return undefined;
  const functionName = toolCall.function.name;
  return plugins.find((plugin) =>
    Array.isArray(plugin.mcpDetails?.tools)
      ? plugin.mcpDetails.tools.some((tool) => tool === functionName)
      : plugin.id === functionName,
  );
}
