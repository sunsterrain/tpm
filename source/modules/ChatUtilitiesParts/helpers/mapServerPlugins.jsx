export const mapServerPlugins = (userMcpConnections) =>
  (userMcpConnections || []).map((userMcpConnection) => ({
    id: userMcpConnection.id,
    uuid: userMcpConnection.id,
    sourceUUID: null,
    title: userMcpConnection.name,
    iconURL: userMcpConnection.iconURL,
    overviewMarkdown: userMcpConnection.description || "",
    enabled: userMcpConnection.enabled,
    emoji: null,
    isServerPlugin: true,
    hideUsageInUserConversation:
      userMcpConnection.hideUsageInUserConversation !== undefined &&
      userMcpConnection.hideUsageInUserConversation,
    turnedOnByDefault:
      userMcpConnection.turnedOnByDefault !== undefined &&
      userMcpConnection.turnedOnByDefault,
    userSettings: null,
    mcpHttpPlugin: true,
    createdAt: userMcpConnection.createdAt || new Date(),
    pluginFunctions: [
      {
        id: "func_" + userMcpConnection.id,
        name: "MCP HTTP",
        implementationType: "mcp_http",
        outputType: "respond_to_ai",
        mcpConnectionID: userMcpConnection.id,
        disabledToolNames: userMcpConnection.disabledToolNames || [],
      },
    ],
    pluginType: "PLUGIN_TYPE_MCP_HTTP",
  }));
