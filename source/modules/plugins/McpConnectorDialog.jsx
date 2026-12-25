import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { McpConnectionAuthentication } from "./McpConnectionAuthentication.jsx";
import { useCallback, useState } from "react";
import "../Dialog.jsx";
import "../ui/ThemedButton.jsx";
import "../ui/LabeledCheckbox.jsx";
import {
  getOAuthClientMetadata,
  computeTokenExpiryDate,
} from "../ChatUtilities.jsx";
import {
  useMcpClients,
  needsOAuthAuthorization,
  OAuthClientRequiredError,
  OAuthClientRegistrationError,
  OAuthRefreshTokenError,
} from "./OAuthClient.jsx";
import "../ChatStorage.jsx";
import "../icons/SidebarLayoutIcon.jsx";
import "../icons/DisconnectedPlugIcon.jsx";
import "../icons/CloudOutlineIcon.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import "./McpSetupPanel.jsx";
import { McpConnectorClientNotInitializedError } from "./McpConnectorProvider.jsx";
import "../account/CloudLoginForm.jsx";
import "../icons/ChevronLeftIcon.jsx";
import "../account/CloudTokenHook.jsx";
import { toast } from "react-hot-toast";
import {
  AuthenticationRequiredError,
  MCPClientError,
} from "../ModelResponse.jsx";
import { McpConnectorUpgradeRequiredError } from "./McpConnectorClient.jsx";
import { ConnectorDialog } from "./McpConnectorDialogParts/ConnectorDialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";

import { AuthenticatingPleaseWaitRow } from "./McpConnectorDialogElements.jsx";
function McpConnectorDialog({ connectionID }) {
  const [authURL, setAuthURL] = useState(null);
  const [isConnectorDialogOpen, setIsConnectorDialogOpen] = useState(false);
  const [showRow, setShowRow] = useState(false);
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
  const found = mcpConnections.find(
    (mcpConnection) => mcpConnection.id === connectionID,
  );
  const oAuthClientMetadata = getOAuthClientMetadata();
  const via = found?.connectorID
    ? getConnectorByID(found.connectorID)?.name
    : null;
  const updateFlag = useCallback(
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
      if (found?.status === "MCP_CONNECTED") {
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
      await updateFlag({
        ...found,
        connectorID,
      });
    },
    [
      connectionID,
      found,
      setMCPConnections,
      setUserPreferredConnectorID,
      updateFlag,
    ],
  );
  const handleAuthenticated = async (params) => {
    try {
      setShowRow(true);
      const mCPOAuthUtils = getMCPOAuthUtils(found);
      const { openID, tokenData } = await mCPOAuthUtils.handleOauthCallback({
        oauthConfig: found.lastUsedOauthConfig,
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
      if (tokenData.refresh_token && found.lastUsedOauthConfig) {
        try {
          options.tokenData = await mCPOAuthUtils.getRefreshToken({
            refreshToken: tokenData.refresh_token,
            oauthConfig: found.lastUsedOauthConfig,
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
          previousMCPConnection.id === found.id
            ? {
                ...previousMCPConnection,
                ...options,
              }
            : previousMCPConnection,
        ),
      );
      await updateFlag({
        ...found,
        tokenData: options.tokenData,
        tokenCreatedAt,
        accessExpiredAt: options.accessExpiredAt,
      });
    } catch (error) {
      console.error("Error exchanging token:", error);
      throw error;
    } finally {
      setShowRow(false);
    }
  };
  return (
    <>
      {found ? (
        <Stack mt="4">
          {showRow ? (
            <AuthenticatingPleaseWaitRow>
              <LoadingSpinner />
              <span>
                <Trans id="7AVlR_" /* Authenticating, please wait... */ />
              </span>
            </AuthenticatingPleaseWaitRow>
          ) : null}
          <McpConnectionAuthentication
            connection={found}
            isConnected={found.status === "MCP_CONNECTED"}
            authURL={authURL}
            onAuthURLUsed={() => setAuthURL(null)}
            onAuthenticated={handleAuthenticated}
            onConnect={async () => {
              await updateFlag(found);
            }}
            disabled={isConnecting || showRow}
            via={via}
            onViaTextClicked={() => {
              setIsConnectorDialogOpen(true);
            }}
            onDisconnect={async () => {
              setMCPConnections((previousMCPConnections) =>
                previousMCPConnections.map((previousMCPConnection) =>
                  previousMCPConnection.id === found.id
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
        currentConnectorID={found?.connectorID}
      />
    </>
  );
}
export { McpConnectorDialog };
