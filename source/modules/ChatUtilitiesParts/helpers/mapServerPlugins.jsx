export let mapServerPlugins = (value2) =>
  (value2 || []).map((item) => ({
    id: item.id,
    uuid: item.id,
    sourceUUID: null,
    title: item.name,
    iconURL: item.iconURL,
    overviewMarkdown: item.description || "",
    enabled: item.enabled,
    emoji: null,
    isServerPlugin: true,
    hideUsageInUserConversation:
      void 0 !== item.hideUsageInUserConversation &&
      item.hideUsageInUserConversation,
    turnedOnByDefault:
      void 0 !== item.turnedOnByDefault && item.turnedOnByDefault,
    userSettings: null,
    mcpHttpPlugin: true,
    createdAt: item.createdAt || new Date(),
    pluginFunctions: [
      {
        id: "func_" + item.id,
        name: "MCP HTTP",
        implementationType: "mcp_http",
        outputType: "respond_to_ai",
        mcpConnectionID: item.id,
        disabledToolNames: item.disabledToolNames || [],
      },
    ],
    pluginType: "PLUGIN_TYPE_MCP_HTTP",
  }));
