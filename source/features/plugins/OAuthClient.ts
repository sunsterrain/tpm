import { i18n } from "@lingui/core";
import { useMcpConnector } from "./McpConnectorProvider.tsx";
import { useCloudToken } from "../account/useCloudToken.ts";
import { useCallback, useMemo } from "react";
import { NoMCPConnectorError } from "../chat/generation/ModelResponse.ts";
import { getOAuthClientMetadata } from "./pluginConnections.ts";
import { useUserMcpConnections } from "./useUserMcpConnections.ts";
import { createOAuthConnection } from "./createOAuthConnection.ts";
import { useUserPreferredConnectorID } from "./pluginPreferences.ts";
import { OAuthFlowClient } from "./oAuthClientHelpers.ts";
import type { MCPClient } from "../chat/generation/MCPClient.ts";

export const needsOAuthAuthorization = ({
  userOauthClient,
  tokenData,
}: {
  userOauthClient: any;
  tokenData: any;
}) => !!(userOauthClient?.clientID && userOauthClient?.clientSecret && !tokenData?.access_token);

const oauthSessions: Record<string, any> = {};
export function useMcpClients() {
  const [mcpConnections, setMCPConnections, areConnectionsLoaded, getLatestConnections] =
    useUserMcpConnections();
  const [userPreferredConnectorID, setUserPreferredConnectorID] = useUserPreferredConnectorID("");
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
    (connectorID: string) =>
      getAvailableConnectors().find((connector) => connector.id === connectorID),
    [getAvailableConnectors],
  );
  const userPreferredConnector = useMemo(
    () => (userPreferredConnectorID ? getConnectorByID(userPreferredConnectorID) : null),
    [userPreferredConnectorID, getConnectorByID],
  );
  const getFetchFn = useCallback(
    (mcpConnection: any) => {
      const connectorByID = getConnectorByID(mcpConnection.connectorID || userPreferredConnectorID);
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
    (mcpConnection: { id: string; url: string; userHeaders: any }) =>
      new OAuthFlowClient({
        fetchFn: getFetchFn(mcpConnection),
      }),
    [getFetchFn],
  );
  return {
    getClientSideMCPClient: useCallback(
      async ({
        mcpConnection,
        key,
        autoDisconnect = true,
        fn,
      }: {
        mcpConnection: { id: string; url: string; userHeaders: any };
        key: string;
        autoDisconnect?: boolean;
        fn: (oauthConnection: MCPClient) => any;
      }) => {
        const connectionKey = `k=${key}:c=${mcpConnection.id}`;
        const oAuthClientMetadata = getOAuthClientMetadata();
        const fetchFn = getFetchFn(mcpConnection);
        const oauthConnection = await createOAuthConnection({
          mcpConnection,
          getLatestMCPConnection: async () =>
            (await getLatestConnections()).find((item: any) => item.id === mcpConnection.id),
          clientInfo: oAuthClientMetadata,
          fetchFn,
          onTokenRefreshed: async (tokenData) => {
            const tokenCreatedAt = new Date().toISOString();
            await setMCPConnections((previousMCPConnections: any[]) =>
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
            oauthSessions[connectionKey] = sessionData;
          },
          getSessionData: async () => oauthSessions[connectionKey],
        });
        const result = await fn(oauthConnection);
        if (autoDisconnect) {
          oauthConnection.disconnect();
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
