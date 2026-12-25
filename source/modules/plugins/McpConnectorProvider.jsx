import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { i18n } from "@lingui/core";
import { McpConnectorClient } from "./McpConnectorClient.jsx";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { createPersistedState } from "../LocalState.jsx";
import { v5 } from "uuid";
import { tryParseJson } from "../ChatUtilities.jsx";
const McpConnectorContext = createContext();
const useSavedMCPConnectorDetails = createPersistedState(
  "useSavedMCPConnectorDetails",
);
const useSavedMCPServersJSON = createPersistedState("useSavedMCPServersJSON");
class McpConnectorClientNotInitializedError extends Error {
  constructor(errorMessage) {
    super(errorMessage);
    this.name = "MCPConnectorClientNotInitializedError";
  }
}
function McpConnectorProvider({ children }) {
  const [savedMCPConnectorDetails, setSavedMCPConnectorDetails] =
    useSavedMCPConnectorDetails();
  const [savedMCPServersJSON, setSavedMCPServersJSON] =
    useSavedMCPServersJSON("");
  const [items, setItems] = useState([]);
  useMountEffect(() => {
    _();
  });
  const getMcpConnectorClient = useCallback(
    () =>
      savedMCPConnectorDetails
        ? new McpConnectorClient({
            url: savedMCPConnectorDetails.url,
            authToken: savedMCPConnectorDetails.token,
          })
        : null,
    [savedMCPConnectorDetails],
  );
  const startServers = async (serversJSON) => {
    if (serversJSON || savedMCPServersJSON)
      return await getMcpConnectorClient().startServers(
        JSON.parse(serversJSON || savedMCPServersJSON),
      );
  };
  const getServers = useCallback(
    async () => await getMcpConnectorClient().getServers(),
    [getMcpConnectorClient],
  );
  const stopServer = useCallback(
    async (serverID) => await getMcpConnectorClient().stopServer(serverID),
    [getMcpConnectorClient],
  );
  const mcpConnectFetch = useCallback(
    async (requestURL, requestOptions) => {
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
  const callMCPTool = async ({ serverID, name, params } = {}) =>
    await getMcpConnectorClient().callTool({
      serverID,
      name,
      params,
    });
  const getToolsByServer = async (serverID) =>
    await getMcpConnectorClient().getTools({
      serverID,
    });
  const _ = useCallback(async () => {
    if (!savedMCPConnectorDetails) return [];
    setItems(await getServers());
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
        .map((item) => {
          const uuid = v5(item, "c06bebc2-234b-4987-9abc-914d9a042cbb");
          const options = {
            implementationType: "mcp",
            outputType: "respond_to_ai",
            mcpDetails: {
              staticServerID: item,
              generated: true,
              connector: savedMCPConnectorDetails
                ? {
                    url: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  }
                : null,
              serverConfig: getMcpServers[item],
            },
          };
          return {
            id: uuid,
            uuid,
            title: item,
            pluginFunctions: [
              {
                id: "LEGACY_DEFAULT_FUNCTION",
                name: item,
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
        savedMCPConnectorDetails,
        setSavedMCPConnectorDetails,
        mcpAsPlugins,
        savedMCPConnectorDetails,
        callMCPTool,
        getToolsByServer,
        savedMCPServersJSON,
        setSavedMCPServersJSON,
        startServers,
        loadServers: _,
        mcpServers: items,
        stopServer,
        mcpConnectFetch,
        getReadyStatus,
      }}
    >
      {children}
    </McpConnectorContext.Provider>
  );
}
const useMcpConnector = () => useContext(McpConnectorContext);
export {
  McpConnectorProvider,
  useMcpConnector,
  McpConnectorClientNotInitializedError,
};
