import { i18n } from "@lingui/core";
import { useMcpConnector } from "./McpConnectorProvider.jsx";
import { useCloudToken } from "../account/useCloudToken.js";
import { useCallback, useMemo } from "react";
import { NoMCPConnectorError } from "../chat/generation/ModelResponse.js";
import {
  mcpConnectFetch,
  getOAuthClientMetadata,
} from "./pluginConnections.js";
import { useUserMcpConnections } from "./useUserMcpConnections.js";
import { handleClientInfoMcpConnection } from "./handleClientInfoMcpConnection.js";
import { useUserPreferredConnectorID } from "./pluginPreferences.js";
import { OAuthFlowClient } from "./oAuthClientHelpers.js";

export const needsOAuthAuthorization = ({ userOauthClient, tokenData }) =>
  !!(
    userOauthClient?.clientID &&
    userOauthClient?.clientSecret &&
    !tokenData?.access_token
  );

const oauthSessions = {};
export function useMcpClients() {
  const [
    mcpConnections,
    setMCPConnections,
    areConnectionsLoaded,
    getLatestConnections,
  ] = useUserMcpConnections();
  const [userPreferredConnectorID, setUserPreferredConnectorID] =
    useUserPreferredConnectorID("");
  const { mcpConnectFetch, getReadyStatus } = useMcpConnector();
  const { cloudTokenPayload } = useCloudToken();
  const getAvailableConnectors = useCallback(
    () => [
      {
        id: "MCP_CONNECTOR_TM_CLOUD",
        name: "TypingMind Cloud",
        description: i18n._({
          id: "TIC0rO" /* Built-in free cloud connector provided by TypingMind */,
        }),
        fetchFn: mcpConnectFetch,
        getReadyStatus: async () => cloudTokenPayload?.user,
      },
      {
        id: "MCP_CONNECTOR_PRIVATE",
        name: i18n._({
          id: "DXN96h" /* Private MCP Connector */,
        }),
        description: i18n._({
          id: "gfp0Pp" /* Your private MCP connector instance */,
        }),
        fetchFn: mcpConnectFetch,
        getReadyStatus: async () => await getReadyStatus(),
      },
    ],
    [mcpConnectFetch, getReadyStatus, cloudTokenPayload],
  );
  const getConnectorByID = useCallback(
    (connectorID) =>
      getAvailableConnectors().find(
        (connector) => connector.id === connectorID,
      ),
    [getAvailableConnectors],
  );
  const userPreferredConnector = useMemo(
    () =>
      userPreferredConnectorID
        ? getConnectorByID(userPreferredConnectorID)
        : null,
    [userPreferredConnectorID, getConnectorByID],
  );
  const getFetchFn = useCallback(
    (mcpConnection) => {
      const connectorByID = getConnectorByID(
        mcpConnection.connectorID || userPreferredConnectorID,
      );
      if (!connectorByID)
        throw new NoMCPConnectorError(
          i18n._({
            id: "5hyMKr" /* No MCP connector found. Please check your MCP connection settings. */,
          }),
        );
      return connectorByID.fetchFn;
    },
    [getConnectorByID, userPreferredConnectorID],
  );
  const getMCPOAuthUtils = useCallback(
    (mcpConnection) =>
      new OAuthFlowClient({
        fetchFn: getFetchFn(mcpConnection),
      }),
    [getFetchFn],
  );
  return {
    getClientSideMCPClient: useCallback(
      async ({ mcpConnection, key, autoDisconnect = true, fn }) => {
        const text = `k=${key}:c=${mcpConnection.id}`;
        const oAuthClientMetadata = getOAuthClientMetadata();
        const fetchFn = getFetchFn(mcpConnection);
        const clientInfoMcpConnection = await handleClientInfoMcpConnection({
          mcpConnection,
          getLatestMCPConnection: async () =>
            (await getLatestConnections()).find(
              (item) => item.id === mcpConnection.id,
            ),
          clientInfo: oAuthClientMetadata,
          fetchFn,
          onTokenRefreshed: async (tokenData) => {
            const tokenCreatedAt = new Date().toISOString();
            await setMCPConnections((previousMCPConnections) =>
              previousMCPConnections.map((previousMCPConnection) =>
                previousMCPConnection.id === mcpConnection.id
                  ? {
                      ...previousMCPConnection,
                      tokenData,
                      tokenCreatedAt,
                    }
                  : previousMCPConnection,
              ),
            );
          },
          saveSessionData: async (sessionData) => {
            oauthSessions[text] = sessionData;
          },
          getSessionData: async () => oauthSessions[text],
        });
        const result = await fn(clientInfoMcpConnection);
        if (autoDisconnect) {
          clientInfoMcpConnection.disconnect();
        }
        return result;
      },
      [getFetchFn, setMCPConnections, getLatestConnections],
    ),
    mcpConnections,
    setMCPConnections,
    userPreferredConnector,
    setUserPreferredConnectorID,
    getAvailableConnectors,
    getConnectorByID,
    getMCPOAuthUtils,
  };
}
