import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { McpConnectionAuthentication } from "./McpConnectionAuthentication.jsx";
import { useCallback, useState } from "react";
import {
  getOAuthClientMetadata,
  computeTokenExpiryDate,
} from "./pluginConnections.js";
import {
  OAuthClientRequiredError,
  OAuthClientRegistrationError,
  OAuthRefreshTokenError,
} from "./oAuthClientHelpers.js";
import { useMcpClients, needsOAuthAuthorization } from "./OAuthClient.js";
import { McpConnectorClientNotInitializedError } from "./McpConnectorProvider.jsx";
import { toast } from "react-hot-toast";
import {
  AuthenticationRequiredError,
  MCPClientError,
} from "../chat/generation/ModelResponse.js";
import { McpConnectorUpgradeRequiredError } from "./McpConnectorClient.js";
import { ConnectorDialog } from "./ConnectorDialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { AuthenticatingPleaseWaitRow } from "./AuthenticatingPleaseWaitRow.jsx";

export function McpConnectorDialog({ connectionID }) {
  const [authURL, setAuthURL] = useState(null);
  const [isConnectorDialogOpen, setIsConnectorDialogOpen] = useState(false);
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
    (mcpConnection) => mcpConnection.id === connectionID,
  );
  const oAuthClientMetadata = getOAuthClientMetadata();
  const connectorName = matchingMcpConnection?.connectorID
    ? getConnectorByID(matchingMcpConnection.connectorID)?.name
    : null;
  const connectMcpServer = useCallback(
    async (mcpConnection) => {
      if (!mcpConnection.connectorID && !userPreferredConnector) {
        setIsConnectorDialogOpen(true);
        return;
      }
      try {
        setIsConnecting(true);
        try {
          const clientSideMCPClient = await getClientSideMCPClient({
            mcpConnection,
            key: "test-connection",
            fn: async (client) => await client.getTools(),
          });
          if (needsOAuthAuthorization(mcpConnection))
            throw new AuthenticationRequiredError("OAuth sign-in required", {
              responseHeaders: {},
            });
          setMCPConnections((previousMCPConnections) =>
            previousMCPConnections.map((previousMCPConnection) =>
              previousMCPConnection.id === mcpConnection.id
                ? {
                    ...previousMCPConnection,
                    tools: clientSideMCPClient,
                    connectorID:
                      previousMCPConnection.connectorID ||
                      userPreferredConnector?.id,
                    connectedAccountName:
                      previousMCPConnection.tokenData?.access_token?.slice(-4),
                    status: "MCP_CONNECTED",
                    enabled: true,
                  }
                : previousMCPConnection,
            ),
          );
        } catch (error) {
          if (error instanceof AuthenticationRequiredError) {
            const { authURL, oauthConfig, oauthClient } =
              await getMCPOAuthUtils(mcpConnection).getAuthURL({
                responseHeaders: error.responseHeaders,
                responseBodyText: error.responseBodyText,
                mcpURL: mcpConnection.url,
                userOauthClient: mcpConnection.userOauthClient,
                clientInfo: oAuthClientMetadata,
              });
            setMCPConnections((previousMCPConnections) =>
              previousMCPConnections.map((previousMCPConnection) =>
                previousMCPConnection.id === mcpConnection.id
                  ? {
                      ...previousMCPConnection,
                      lastUsedOauthConfig: oauthConfig,
                      oauthClient,
                    }
                  : previousMCPConnection,
              ),
            );
            setAuthURL(authURL);
            return;
          }
          throw error;
        }
      } catch (error) {
        if (error instanceof OAuthClientRequiredError) {
          toast.error(
            i18n._({
              id: "I1aRhy" /* This MCP connection requires OAuth client configuration. Please update the connection sett... */,
            }),
          );
          return;
        }
        if (error instanceof McpConnectorClientNotInitializedError) {
          toast.error(
            i18n._({
              id: "xKe1CJ" /* MCP Connector client is not initialized. Please set it up or select another connector. */,
            }),
          );
          return;
        }
        if (error instanceof OAuthClientRegistrationError) {
          const { url } = mcpConnection;
          const { message } = error;
          toast.error(
            i18n._({
              id: "KAog8q" /* The target MCP server ({mcpURL}) has rejected the connection. Original error message: {ori... */,
              values: {
                mcpURL: url,
                originalErrorMessage: message,
              },
            }),
          );
          return;
        } else if (error instanceof OAuthRefreshTokenError) {
          toast.error(
            i18n._({
              id: "FvM1VE" /* Your session has expired and needs to be re-authenticated. */,
            }),
          );
          return;
        } else if (error instanceof McpConnectorUpgradeRequiredError) {
          toast.error(
            error.message ||
              i18n._({
                id: "xuI-s6" /* Failed to fetch MCP connector. */,
              }),
          );
          return;
        } else if (error instanceof MCPClientError) {
          toast.error(error.message);
          return;
        }
        console.error("MCP connect error:", error);
        captureException(error);
        toast.error(
          i18n._({
            id: "DZqMMX" /* Failed to connect to the MCP server. */,
          }),
        );
      } finally {
        setIsConnecting(false);
      }
    },
    [
      oAuthClientMetadata,
      setMCPConnections,
      getClientSideMCPClient,
      userPreferredConnector,
      setIsConnectorDialogOpen,
      getMCPOAuthUtils,
    ],
  );
  const handleSelect = useCallback(
    async ({ connectorID, rememberChoice }) => {
      if (matchingMcpConnection?.status === "MCP_CONNECTED") {
        setMCPConnections((previousMCPConnections) =>
          previousMCPConnections.map((previousMCPConnection) =>
            previousMCPConnection.id === connectionID
              ? {
                  ...previousMCPConnection,
                  status: "MCP_NOT_CONNECTED",
                  tools: null,
                  enabled: false,
                }
              : previousMCPConnection,
          ),
        );
      }
      setMCPConnections((previousMCPConnections) =>
        previousMCPConnections.map((previousMCPConnection) =>
          previousMCPConnection.id === connectionID
            ? {
                ...previousMCPConnection,
                connectorID,
              }
            : previousMCPConnection,
        ),
      );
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
  const handleAuthenticated = async (params) => {
    try {
      setIsAuthenticating(true);
      const mCPOAuthUtils = getMCPOAuthUtils(matchingMcpConnection);
      const { openID, tokenData } = await mCPOAuthUtils.handleOauthCallback({
        oauthConfig: matchingMcpConnection.lastUsedOauthConfig,
        params,
      });
      const tokenCreatedAt = new Date().toISOString();
      const options = {
        openID,
        tokenData,
        tokenCreatedAt,
        status: "MCP_AUTHENTICATED",
      };
      let needsAuthorization = true;
      if (
        tokenData.refresh_token &&
        matchingMcpConnection.lastUsedOauthConfig
      ) {
        try {
          options.tokenData = await mCPOAuthUtils.getRefreshToken({
            refreshToken: tokenData.refresh_token,
            oauthConfig: matchingMcpConnection.lastUsedOauthConfig,
          });
          needsAuthorization = false;
        } catch (error) {
          console.error("Refresh token test failed:", error);
        }
      }
      if (needsAuthorization) {
        options.accessExpiredAt = computeTokenExpiryDate(
          tokenCreatedAt,
          tokenData,
        );
      }
      await setMCPConnections((previousMCPConnections) =>
        previousMCPConnections.map((previousMCPConnection) =>
          previousMCPConnection.id === matchingMcpConnection.id
            ? {
                ...previousMCPConnection,
                ...options,
              }
            : previousMCPConnection,
        ),
      );
      await connectMcpServer({
        ...matchingMcpConnection,
        tokenData: options.tokenData,
        tokenCreatedAt,
        accessExpiredAt: options.accessExpiredAt,
      });
    } catch (error) {
      console.error("Error exchanging token:", error);
      throw error;
    } finally {
      setIsAuthenticating(false);
    }
  };
  return (
    <>
      {matchingMcpConnection ? (
        <Stack mt="4">
          {isAuthenticating ? (
            <AuthenticatingPleaseWaitRow>
              <LoadingSpinner />
              <span>
                <Trans id="7AVlR_" /* Authenticating, please wait... */ />
              </span>
            </AuthenticatingPleaseWaitRow>
          ) : null}
          <McpConnectionAuthentication
            connection={matchingMcpConnection}
            isConnected={matchingMcpConnection.status === "MCP_CONNECTED"}
            authURL={authURL}
            onAuthURLUsed={() => setAuthURL(null)}
            onAuthenticated={handleAuthenticated}
            onConnect={async () => {
              await connectMcpServer(matchingMcpConnection);
            }}
            disabled={isConnecting || isAuthenticating}
            connectorName={connectorName}
            onSelectConnector={() => {
              setIsConnectorDialogOpen(true);
            }}
            onDisconnect={async () => {
              setMCPConnections((previousMCPConnections) =>
                previousMCPConnections.map((previousMCPConnection) =>
                  previousMCPConnection.id === matchingMcpConnection.id
                    ? {
                        ...previousMCPConnection,
                        status: "MCP_NOT_CONNECTED",
                        tools: null,
                        enabled: false,
                        tokenData: null,
                        openID: null,
                        connectorID: null,
                        lastUsedOauthConfig: null,
                        oauthClient: null,
                      }
                    : previousMCPConnection,
                ),
              );
            }}
          />
        </Stack>
      ) : null}
      <ConnectorDialog
        open={isConnectorDialogOpen}
        setOpen={setIsConnectorDialogOpen}
        onSelect={handleSelect}
        currentConnectorID={matchingMcpConnection?.connectorID}
      />
    </>
  );
}
