import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { McpConnectionAuthentication_f } from "./McpConnectionAuthentication.jsx";
import * as React from "react";
import "../Dialog.jsx";
import "../ui/ThemedButton.jsx";
import "../ui/LabeledCheckbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { t5 as ChatUtilities_t5, Xp as ChatUtilities_Xp } from "../ChatUtilities.jsx";
import { OAuthClient_f } from "./OAuthClient.jsx";
import "../ChatStorage.jsx";
import "../icons/SidebarLayoutIcon.jsx";
import "../icons/DisconnectedPlugIcon.jsx";
import "../icons/CloudOutlineIcon.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import "./McpSetupPanel.jsx";
import { G as McpConnectorProvider_G } from "./McpConnectorProvider.jsx";
import "../account/CloudLoginForm.jsx";
import "../icons/ChevronLeftIcon.jsx";
import "../account/CloudTokenHook.jsx";
import { toast } from "react-hot-toast";
import { AuthenticationRequiredError, MCPClientError } from "../ModelResponse.jsx";
import { G as McpConnectorClient_G } from "./McpConnectorClient.jsx";
import { OAuthClient_D, G as OAuthClient_G, k as OAuthClient_k, v as OAuthClient_v } from "./OAuthClient.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { ConnectorDialog } from "./McpConnectorDialogParts/ConnectorDialog.jsx";
function McpConnectorDialog_f({
  connectionID
}) {
  let [authURL, setAuthURL] = React.useState(null),
    [c, p] = React.useState(false),
    [x, f] = React.useState(false),
    {
      mcpConnections,
      setMCPConnections,
      getClientSideMCPClient,
      getMCPOAuthUtils,
      userPreferredConnector,
      getConnectorByID,
      setUserPreferredConnectorID
    } = OAuthClient_f(),
    [I, P] = React.useState(false),
    T = mcpConnections.find(t => t.id === connectionID),
    E = ChatUtilities_t5(),
    A = T?.connectorID ? getConnectorByID(T.connectorID)?.name : null,
    L = React.useCallback(async e => {
      if (!e.connectorID && !userPreferredConnector) return void p(true);
      try {
        P(true);
        try {
          let t = await getClientSideMCPClient({
            mcpConnection: e,
            key: "test-connection",
            fn: async e => await e.getTools()
          });
          if (OAuthClient_D(e)) throw new AuthenticationRequiredError("OAuth sign-in required", {
            responseHeaders: {}
          });
          setMCPConnections(s => s.map(s => s.id === e.id ? {
            ...s,
            tools: t,
            connectorID: s.connectorID || userPreferredConnector?.id,
            connectedAccountName: s.tokenData?.access_token?.slice(-4),
            status: "MCP_CONNECTED",
            enabled: true
          } : s));
        } catch (error) {
          if (error instanceof AuthenticationRequiredError) {
            let {
              authURL: s,
              oauthConfig,
              oauthClient
            } = await getMCPOAuthUtils(e).getAuthURL({
              responseHeaders: error.responseHeaders,
              responseBodyText: error.responseBodyText,
              mcpURL: e.url,
              userOauthClient: e.userOauthClient,
              clientInfo: E
            });
            setMCPConnections(t => t.map(t => t.id === e.id ? {
              ...t,
              lastUsedOauthConfig: oauthConfig,
              oauthClient
            } : t)), setAuthURL(s);
            return;
          }
          throw error;
        }
      } catch (error) {
        if (error instanceof OAuthClient_G) return void toast.error(i18n._({
          id: "I1aRhy"
        }));
        if (error instanceof McpConnectorProvider_G) return void toast.error(i18n._({
          id: "xKe1CJ"
        }));
        if (error instanceof OAuthClient_k) {
          let {
              url
            } = e,
            {
              message
            } = error;
          toast.error(i18n._({
            id: "KAog8q",
            values: {
              mcpURL: url,
              originalErrorMessage: message
            }
          }));
          return;
        } else if (error instanceof OAuthClient_v) return void toast.error(i18n._({
          id: "FvM1VE"
        }));else if (error instanceof McpConnectorClient_G) return void toast.error(error.message || i18n._({
          id: "xuI-s6"
        }));else if (error instanceof MCPClientError) return void toast.error(error.message);
        console.error("MCP connect error:", error), captureException(error), toast.error(i18n._({
          id: "DZqMMX"
        }));
      } finally {
        P(false);
      }
    }, [E, setMCPConnections, getClientSideMCPClient, userPreferredConnector, p, getMCPOAuthUtils]),
    D = React.useCallback(async ({
      connectorID,
      rememberChoice
    }) => {
      T?.status === "MCP_CONNECTED" && setMCPConnections(t => t.map(t => t.id === connectionID ? {
        ...t,
        status: "MCP_NOT_CONNECTED",
        tools: null,
        enabled: false
      } : t)), setMCPConnections(s => s.map(s => s.id === connectionID ? {
        ...s,
        connectorID
      } : s)), rememberChoice ? setUserPreferredConnectorID(connectorID) : setUserPreferredConnectorID(""), await L({
        ...T,
        connectorID
      });
    }, [connectionID, T, setMCPConnections, setUserPreferredConnectorID, L]),
    R = async e => {
      try {
        f(true);
        let t = getMCPOAuthUtils(T),
          {
            openID,
            tokenData
          } = await t.handleOauthCallback({
            oauthConfig: T.lastUsedOauthConfig,
            params: e
          }),
          r = new Date().toISOString(),
          n = {
            openID,
            tokenData,
            tokenCreatedAt: r,
            status: "MCP_AUTHENTICATED"
          },
          i = true;
        if (tokenData.refresh_token && T.lastUsedOauthConfig) try {
          n.tokenData = await t.getRefreshToken({
            refreshToken: tokenData.refresh_token,
            oauthConfig: T.lastUsedOauthConfig
          }), i = false;
        } catch (error) {
          console.error("Refresh token test failed:", error);
        }
        i && (n.accessExpiredAt = ChatUtilities_Xp(r, tokenData)), await setMCPConnections(e => e.map(e => e.id === T.id ? {
          ...e,
          ...n
        } : e)), await L({
          ...T,
          tokenData: n.tokenData,
          tokenCreatedAt: r,
          accessExpiredAt: n.accessExpiredAt
        });
      } catch (error) {
        throw console.error("Error exchanging token:", error), error;
      } finally {
        f(false);
      }
    };
  return <ReactJsxRuntime.Fragment>
        {[T ? <div className={"mt-4"}>
              {[x ? <div className={"flex items-center justify-end gap-2 text-sm text-slate-500 dark:text-slate-400 mb-2"}>
                    {[<LoadingSpinner />, <span>{<Trans id={"7AVlR_"} />}</span>]}
                  </div> : null, <McpConnectionAuthentication_f connection={T} isConnected={"MCP_CONNECTED" === T.status} authURL={authURL} onAuthURLUsed={() => setAuthURL(null)} onAuthenticated={R} onConnect={async () => {
        await L(T);
      }} disabled={I || x} via={A} onViaTextClicked={() => {
        p(true);
      }} onDisconnect={async () => {
        setMCPConnections(e => e.map(e => e.id === T.id ? {
          ...e,
          status: "MCP_NOT_CONNECTED",
          tools: null,
          enabled: false,
          tokenData: null,
          openID: null,
          connectorID: null,
          lastUsedOauthConfig: null,
          oauthClient: null
        } : e));
      }} />]}
            </div> : null, <ConnectorDialog open={c} setOpen={p} onSelect={D} currentConnectorID={T?.connectorID} />]}
      </ReactJsxRuntime.Fragment>;
}
export { ChatUtilitiesApi, LoadingSpinnerApi };
export { McpConnectorDialog_f };
