import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { i18n } from "@lingui/core";
import { McpConnectorClient } from "./McpConnectorClient.ts";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { v5 } from "uuid";
import { tryParseJson } from "../../shared/utils/data.ts";
import { useSavedMCPConnectorDetails, useSavedMCPServersJSON } from "./pluginPreferences.ts";
import type { ReactNode } from "react";

const McpConnectorContext = createContext<any>();
export class McpConnectorClientNotInitializedError extends Error {
  constructor(errorMessage: string) {
    super(errorMessage);
    this.name = "MCPConnectorClientNotInitializedError";
  }
}

interface CallMCPToolInput {
  serverID?: string;
  name?: string;
  params?: any;
}

export function McpConnectorProvider({ children }: { children: ReactNode }) {
  const [savedMCPConnectorDetails, setSavedMCPConnectorDetails] = useSavedMCPConnectorDetails();
  const [savedMCPServersJSON, setSavedMCPServersJSON] = useSavedMCPServersJSON("");
  const [mcpServers, setMcpServers] = useState<any>([]);
  useMountEffect(() => {
    loadServers();
  });
  const getMcpConnectorClient: any = useCallback(
    () =>
      savedMCPConnectorDetails
        ? new McpConnectorClient({
            url: savedMCPConnectorDetails.url,
            authToken: savedMCPConnectorDetails.token,
          })
        : null,
    [savedMCPConnectorDetails],
  );
  const startServers = async (serversJSON?: string) => {
    if (serversJSON || savedMCPServersJSON)
      return await getMcpConnectorClient()!.startServers(
        JSON.parse(serversJSON || savedMCPServersJSON),
      );
  };
  const getServers = useCallback(
    async () => await getMcpConnectorClient()!.getServers(),
    [getMcpConnectorClient],
  );
  const stopServer = useCallback(
    async (serverID: string) => await getMcpConnectorClient()!.stopServer(serverID),
    [getMcpConnectorClient],
  );
  const mcpConnectFetch = useCallback(
    async (requestURL: string, requestOptions: any) => {
      const mcpConnectorClient = getMcpConnectorClient();
      if (!mcpConnectorClient)
        throw new McpConnectorClientNotInitializedError(
          i18n._({
            id: "X6Z49I" /* MCP Connector client is not initialized */,
          }),
        );
      return await mcpConnectorClient.fetch(requestURL, requestOptions);
    },
    [getMcpConnectorClient],
  );
  const callMCPTool = async ({ serverID, name, params }: CallMCPToolInput = {}) =>
    await getMcpConnectorClient()!.callTool({
      serverID,
      name,
      params,
    });
  const getToolsByServer = async (serverID: string) =>
    await getMcpConnectorClient()!.getTools({
      serverID,
    });
  const loadServers = useCallback(async () => {
    if (!savedMCPConnectorDetails) return [];
    setMcpServers(await getServers());
  }, [getServers, savedMCPConnectorDetails]);
  const getReadyStatus = useCallback(
    async () => await getMcpConnectorClient()?.ping(),
    [getMcpConnectorClient],
  );
  const getMcpServers = useMemo(
    () => tryParseJson(savedMCPServersJSON)?.mcpServers || {},
    [savedMCPServersJSON],
  );
  const mcpAsPlugins = useMemo(
    () =>
      Object.keys(getMcpServers)
        .sort()
        .map((staticServerID) => {
          const uuid = v5(staticServerID, "c06bebc2-234b-4987-9abc-914d9a042cbb");
          const options = {
            implementationType: "mcp",
            outputType: "respond_to_ai",
            mcpDetails: {
              staticServerID,
              generated: true,
              connector: savedMCPConnectorDetails
                ? {
                    url: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  }
                : null,
              serverConfig: getMcpServers[staticServerID],
            },
          };
          return {
            id: uuid,
            uuid,
            title: staticServerID,
            pluginFunctions: [
              {
                id: "LEGACY_DEFAULT_FUNCTION",
                name: staticServerID,
                ...options,
              },
            ],
            pluginType: "PLUGIN_TYPE_MCP",
            ...options,
          };
        }),
    [getMcpServers, savedMCPConnectorDetails],
  );
  return (
    <McpConnectorContext.Provider
      value={{
        setSavedMCPConnectorDetails,
        mcpAsPlugins,
        savedMCPConnectorDetails,
        callMCPTool,
        getToolsByServer,
        savedMCPServersJSON,
        setSavedMCPServersJSON,
        startServers,
        loadServers,
        mcpServers,
        stopServer,
        mcpConnectFetch,
        getReadyStatus,
      }}
    >
      {children}
    </McpConnectorContext.Provider>
  );
}

export const useMcpConnector = () => useContext(McpConnectorContext);
