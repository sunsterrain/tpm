import { showMcpConnectError } from "./showMcpConnectError.ts";
import { useCallback, useState } from "react";
import { getOAuthClientMetadata, computeTokenExpiryDate } from "./pluginConnections.ts";
import { useMcpClients, needsOAuthAuthorization } from "./OAuthClient.ts";
import { AuthenticationRequiredError } from "../chat/generation/ModelResponse.ts";

/** Connects one MCP server: chooses a connector, signs in when needed, and stores the result. */
export function useMcpConnection({
  connectionID,
  onConnectorNeeded,
}: {
  connectionID: any;
  onConnectorNeeded: (...args: any[]) => any;
}) {
  const [authURL, setAuthURL] = useState<any>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const {
    mcpConnections,
    setMCPConnections,
    getClientSideMCPClient,
    getMCPOAuthUtils,
    userPreferredConnector,
    getConnectorByID,
    setUserPreferredConnectorID,
  } = useMcpClients();
  const [isConnecting, setIsConnecting] = useState(false);
  const matchingMcpConnection = mcpConnections.find(
    (mcpConnection: any) => mcpConnection.id === connectionID,
  );
  const oAuthClientMetadata = getOAuthClientMetadata();
  const connectorName = matchingMcpConnection?.connectorID
    ? getConnectorByID(matchingMcpConnection.connectorID)?.name
    : null;
  const updateConnection = (id: string, changes: any) =>
    setMCPConnections((previousMCPConnections: any) =>
      previousMCPConnections.map((previousMCPConnection: any) =>
        previousMCPConnection.id === id
          ? {
              ...previousMCPConnection,
              ...(typeof changes === "function" ? changes(previousMCPConnection) : changes),
            }
          : previousMCPConnection,
      ),
    );
  const connectMcpServer = useCallback(
    async (mcpConnection: any) => {
      if (!mcpConnection.connectorID && !userPreferredConnector) {
        onConnectorNeeded();
        return;
      }
      try {
        setIsConnecting(true);
        try {
          const tools = await getClientSideMCPClient({
            mcpConnection,
            key: "test-connection",
            fn: async (client: any) => await client.getTools(),
          });
          if (needsOAuthAuthorization(mcpConnection))
            throw new AuthenticationRequiredError("OAuth sign-in required", {
              responseHeaders: {},
            });
          updateConnection(mcpConnection.id, (previousMCPConnection: any) => ({
            tools,
            connectorID: previousMCPConnection.connectorID || userPreferredConnector?.id,
            connectedAccountName: previousMCPConnection.tokenData?.access_token?.slice(-4),
            status: "MCP_CONNECTED",
            enabled: true,
          }));
        } catch (error) {
          if (error instanceof AuthenticationRequiredError) {
            const { authURL, oauthConfig, oauthClient } = await getMCPOAuthUtils(
              mcpConnection,
            ).getAuthURL({
              responseHeaders: error.responseHeaders,
              responseBodyText: error.responseBodyText,
              mcpURL: mcpConnection.url,
              userOauthClient: mcpConnection.userOauthClient,
              clientInfo: oAuthClientMetadata,
            });
            updateConnection(mcpConnection.id, {
              lastUsedOauthConfig: oauthConfig,
              oauthClient,
            });
            setAuthURL(authURL);
            return;
          }
          throw error;
        }
      } catch (error) {
        showMcpConnectError(error, mcpConnection);
      } finally {
        setIsConnecting(false);
      }
    },
    [
      oAuthClientMetadata,
      setMCPConnections,
      getClientSideMCPClient,
      userPreferredConnector,
      onConnectorNeeded,
      getMCPOAuthUtils,
    ],
  );
  const selectConnector = useCallback(
    async ({ connectorID, rememberChoice }: { connectorID: any; rememberChoice: any }) => {
      if (matchingMcpConnection?.status === "MCP_CONNECTED") {
        updateConnection(connectionID, {
          status: "MCP_NOT_CONNECTED",
          tools: null,
          enabled: false,
        });
      }
      updateConnection(connectionID, {
        connectorID,
      });
      if (rememberChoice) {
        setUserPreferredConnectorID(connectorID);
      } else {
        setUserPreferredConnectorID("");
      }
      await connectMcpServer({
        ...matchingMcpConnection,
        connectorID,
      });
    },
    [
      connectionID,
      matchingMcpConnection,
      setMCPConnections,
      setUserPreferredConnectorID,
      connectMcpServer,
    ],
  );
  const completeSignIn = async (params: Record<string, any>) => {
    try {
      setIsAuthenticating(true);
      const oauthUtils = getMCPOAuthUtils(matchingMcpConnection);
      const { openID, tokenData } = await oauthUtils.handleOauthCallback({
        oauthConfig: matchingMcpConnection.lastUsedOauthConfig,
        params,
      });
      const tokenCreatedAt = new Date().toISOString();
      const signInDetails: any = {
        openID,
        tokenData,
        tokenCreatedAt,
        status: "MCP_AUTHENTICATED",
      };
      let needsAuthorization = true;
      if (tokenData.refresh_token && matchingMcpConnection.lastUsedOauthConfig) {
        try {
          signInDetails.tokenData = await oauthUtils.getRefreshToken({
            refreshToken: tokenData.refresh_token,
            oauthConfig: matchingMcpConnection.lastUsedOauthConfig,
          });
          needsAuthorization = false;
        } catch (error) {
          console.error("Refresh token test failed:", error);
        }
      }
      if (needsAuthorization) {
        signInDetails.accessExpiredAt = computeTokenExpiryDate(tokenCreatedAt, tokenData);
      }
      await updateConnection(matchingMcpConnection.id, {
        ...signInDetails,
      });
      await connectMcpServer({
        ...matchingMcpConnection,
        tokenData: signInDetails.tokenData,
        tokenCreatedAt,
        accessExpiredAt: signInDetails.accessExpiredAt,
      });
    } catch (error) {
      console.error("Error exchanging token:", error);
      throw error;
    } finally {
      setIsAuthenticating(false);
    }
  };
  const disconnect = async () => {
    updateConnection(matchingMcpConnection.id, {
      status: "MCP_NOT_CONNECTED",
      tools: null,
      enabled: false,
      tokenData: null,
      openID: null,
      connectorID: null,
      lastUsedOauthConfig: null,
      oauthClient: null,
    });
  };
  return {
    connection: matchingMcpConnection,
    connectorName,
    authURL,
    clearAuthURL: () => setAuthURL(null),
    isConnecting,
    isAuthenticating,
    connect: () => connectMcpServer(matchingMcpConnection),
    completeSignIn,
    selectConnector,
    disconnect,
  };
}
