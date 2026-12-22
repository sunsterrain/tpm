import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { McpConnectionAuthentication } from "./McpConnectionAuthentication.jsx";
import * as React from "react";
import "../Dialog.jsx";
import "../ui/ThemedButton.jsx";
import "../ui/LabeledCheckbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import {
  getOAuthClientMetadata,
  computeTokenExpiryDate,
} from "../ChatUtilities.jsx";
import { OAuthClient } from "./OAuthClient.jsx";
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
import {
  needsOAuthAuthorization,
  OAuthClientRequiredError,
  OAuthClientRegistrationError,
  OAuthRefreshTokenError,
} from "./OAuthClient.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { ConnectorDialog } from "./McpConnectorDialogParts/ConnectorDialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";
function McpConnectorDialog({ connectionID }) {
  let [authURL, setAuthURL] = React.useState(null),
    [isOpen, setIsOpen] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    {
      mcpConnections,
      setMCPConnections,
      getClientSideMCPClient,
      getMCPOAuthUtils,
      userPreferredConnector,
      getConnectorByID,
      setUserPreferredConnectorID,
    } = OAuthClient(),
    [flag2, setFlag2] = React.useState(false),
    found = mcpConnections.find(
      (mcpConnection) => mcpConnection.id === connectionID,
    ),
    oAuthClientMetadata = getOAuthClientMetadata(),
    via = found?.connectorID ? getConnectorByID(found.connectorID)?.name : null,
    callback = React.useCallback(
      async (value) => {
        if (!value.connectorID && !userPreferredConnector)
          return void setIsOpen(true);
        try {
          setFlag2(true);
          try {
            let clientSideMCPClient = await getClientSideMCPClient({
              mcpConnection: value,
              key: "test-connection",
              fn: async (value2) => await value2.getTools(),
            });
            if (needsOAuthAuthorization(value))
              throw new AuthenticationRequiredError("OAuth sign-in required", {
                responseHeaders: {},
              });
            setMCPConnections((previousMCPConnections) =>
              previousMCPConnections.map((previousMCPConnection) =>
                previousMCPConnection.id === value.id
                  ? {
                      ...previousMCPConnection,
                      tools: clientSideMCPClient,
                      connectorID:
                        previousMCPConnection.connectorID ||
                        userPreferredConnector?.id,
                      connectedAccountName:
                        previousMCPConnection.tokenData?.access_token?.slice(
                          -4,
                        ),
                      status: "MCP_CONNECTED",
                      enabled: true,
                    }
                  : previousMCPConnection,
              ),
            );
          } catch (error) {
            if (error instanceof AuthenticationRequiredError) {
              let {
                authURL: authURL2,
                oauthConfig,
                oauthClient,
              } = await getMCPOAuthUtils(value).getAuthURL({
                responseHeaders: error.responseHeaders,
                responseBodyText: error.responseBodyText,
                mcpURL: value.url,
                userOauthClient: value.userOauthClient,
                clientInfo: oAuthClientMetadata,
              });
              setMCPConnections((previousMCPConnections) =>
                previousMCPConnections.map((previousMCPConnection) =>
                  previousMCPConnection.id === value.id
                    ? {
                        ...previousMCPConnection,
                        lastUsedOauthConfig: oauthConfig,
                        oauthClient,
                      }
                    : previousMCPConnection,
                ),
              );
              setAuthURL(authURL2);
              return;
            }
            throw error;
          }
        } catch (error) {
          if (error instanceof OAuthClientRequiredError)
            return void toast.error(
              i18n._({
                id: "I1aRhy",
              }),
            );
          if (error instanceof McpConnectorClientNotInitializedError)
            return void toast.error(
              i18n._({
                id: "xKe1CJ",
              }),
            );
          if (error instanceof OAuthClientRegistrationError) {
            let { url } = value,
              { message } = error;
            toast.error(
              i18n._({
                id: "KAog8q",
                values: {
                  mcpURL: url,
                  originalErrorMessage: message,
                },
              }),
            );
            return;
          } else if (error instanceof OAuthRefreshTokenError)
            return void toast.error(
              i18n._({
                id: "FvM1VE",
              }),
            );
          else if (error instanceof McpConnectorUpgradeRequiredError)
            return void toast.error(
              error.message ||
                i18n._({
                  id: "xuI-s6",
                }),
            );
          else if (error instanceof MCPClientError)
            return void toast.error(error.message);
          console.error("MCP connect error:", error);
          captureException(error);
          toast.error(
            i18n._({
              id: "DZqMMX",
            }),
          );
        } finally {
          setFlag2(false);
        }
      },
      [
        oAuthClientMetadata,
        setMCPConnections,
        getClientSideMCPClient,
        userPreferredConnector,
        setIsOpen,
        getMCPOAuthUtils,
      ],
    ),
    handleSelect = React.useCallback(
      async ({ connectorID, rememberChoice }) => {
        found?.status === "MCP_CONNECTED" &&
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
        rememberChoice
          ? setUserPreferredConnectorID(connectorID)
          : setUserPreferredConnectorID("");
        await callback({
          ...found,
          connectorID,
        });
      },
      [
        connectionID,
        found,
        setMCPConnections,
        setUserPreferredConnectorID,
        callback,
      ],
    ),
    handleAuthenticated = async (value) => {
      try {
        setFlag(true);
        let mCPOAuthUtils = getMCPOAuthUtils(found),
          { openID, tokenData } = await mCPOAuthUtils.handleOauthCallback({
            oauthConfig: found.lastUsedOauthConfig,
            params: value,
          }),
          value2 = new Date().toISOString(),
          options = {
            openID,
            tokenData,
            tokenCreatedAt: value2,
            status: "MCP_AUTHENTICATED",
          },
          flag3 = true;
        if (tokenData.refresh_token && found.lastUsedOauthConfig)
          try {
            options.tokenData = await mCPOAuthUtils.getRefreshToken({
              refreshToken: tokenData.refresh_token,
              oauthConfig: found.lastUsedOauthConfig,
            });
            flag3 = false;
          } catch (error) {
            console.error("Refresh token test failed:", error);
          }
        flag3 &&
          (options.accessExpiredAt = computeTokenExpiryDate(value2, tokenData));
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
        await callback({
          ...found,
          tokenData: options.tokenData,
          tokenCreatedAt: value2,
          accessExpiredAt: options.accessExpiredAt,
        });
      } catch (error) {
        console.error("Error exchanging token:", error);
        throw error;
      } finally {
        setFlag(false);
      }
    };
  return (
    <ReactJsxRuntime.Fragment>
      {found ? (
        <Stack mt="4">
          {flag ? (
            <Stack
              layout="row"
              align="center"
              justify="end"
              gap="2"
              textSize="sm"
              className="text-slate-500 dark:text-slate-400"
              mb="2"
            >
              <LoadingSpinner />
              <span>
                <Trans id="7AVlR_" />
              </span>
            </Stack>
          ) : null}
          <McpConnectionAuthentication
            connection={found}
            isConnected={found.status === "MCP_CONNECTED"}
            authURL={authURL}
            onAuthURLUsed={() => setAuthURL(null)}
            onAuthenticated={handleAuthenticated}
            onConnect={async () => {
              await callback(found);
            }}
            disabled={flag2 || flag}
            via={via}
            onViaTextClicked={() => {
              setIsOpen(true);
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
        open={isOpen}
        setOpen={setIsOpen}
        onSelect={handleSelect}
        currentConnectorID={found?.connectorID}
      />
    </ReactJsxRuntime.Fragment>
  );
}
export { ChatUtilitiesApi, LoadingSpinnerApi };
export { McpConnectorDialog };
