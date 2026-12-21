import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { McpConnectionAuthenticationApi as McpConnectionAuthenticationApiImport } from "./McpConnectionAuthentication.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { DialogApi as DialogApiImport } from "../Dialog.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { LabeledCheckboxApi as LabeledCheckboxApiImport } from "../ui/LabeledCheckbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { OAuthClientApi as OAuthClientApiImport } from "./OAuthClient.jsx";
import { ChatStorageSection12 as ChatStorageSection12Import } from "../ChatStorage.jsx";
import { SidebarLayoutIconApi as SidebarLayoutIconApiImport } from "../icons/SidebarLayoutIcon.jsx";
import { DisconnectedPlugIconApi as DisconnectedPlugIconApiImport } from "../icons/DisconnectedPlugIcon.jsx";
import { CloudOutlineIconApi as CloudOutlineIconApiImport } from "../icons/CloudOutlineIcon.jsx";
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "../icons/ReactIconsLargeSolidPack.jsx";
import { McpSetupPanelApi as McpSetupPanelApiImport } from "./McpSetupPanel.jsx";
import { McpConnectorProviderApi as McpConnectorProviderApiImport } from "./McpConnectorProvider.jsx";
import { CloudLoginFormApi as CloudLoginFormApiImport } from "../account/CloudLoginForm.jsx";
import { ChevronLeftIconApi as ChevronLeftIconApiImport } from "../icons/ChevronLeftIcon.jsx";
import { CloudTokenHookApi as CloudTokenHookApiImport } from "../account/CloudTokenHook.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ModelResponseSection9 as ModelResponseSection9Import } from "../ModelResponse.jsx";
import { McpConnectorClientApi as McpConnectorClientApiImport } from "./McpConnectorClient.jsx";
import { OAuthClientSection1 as OAuthClientSection1Import } from "./OAuthClient.jsx";
let McpConnectorDialogApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var SentryBrowser = SentryBrowserImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var McpConnectionAuthenticationApi = McpConnectionAuthenticationApiImport;
var React = ReactImport;
var DialogApi = DialogApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var LabeledCheckboxApi = LabeledCheckboxApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var OAuthClientApi = OAuthClientApiImport;
var ChatStorageSection12 = ChatStorageSection12Import;
var SidebarLayoutIconApi = SidebarLayoutIconApiImport;
var DisconnectedPlugIconApi = DisconnectedPlugIconApiImport;
var CloudOutlineIconApi = CloudOutlineIconApiImport;
var ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
var McpSetupPanelApi = McpSetupPanelApiImport;
var McpConnectorProviderApi = McpConnectorProviderApiImport;
var CloudLoginFormApi = CloudLoginFormApiImport;
var ChevronLeftIconApi = ChevronLeftIconApiImport;
var CloudTokenHookApi = CloudTokenHookApiImport;
import { ConnectorDialog } from "./McpConnectorDialogParts/ConnectorDialog.jsx";
var ReactHotToast = ReactHotToastImport;
var ModelResponseSection9 = ModelResponseSection9Import;
var McpConnectorClientApi = McpConnectorClientApiImport;
var OAuthClientSection1 = OAuthClientSection1Import;
McpConnectorDialogApi = {
  f: function ({
    connectionID
  }) {
    let [authURL, setAuthURL] = (0, React.useState)(null),
      [c, p] = (0, React.useState)(false),
      [x, f] = (0, React.useState)(false),
      {
        mcpConnections,
        setMCPConnections,
        getClientSideMCPClient,
        getMCPOAuthUtils,
        userPreferredConnector,
        getConnectorByID,
        setUserPreferredConnectorID
      } = (0, OAuthClientApi.f)(),
      [I, P] = (0, React.useState)(false),
      T = mcpConnections.find(t => t.id === connectionID),
      E = (0, ChatUtilitiesApi.t5)(),
      A = T?.connectorID ? getConnectorByID(T.connectorID)?.name : null,
      L = (0, React.useCallback)(async e => {
        if (!e.connectorID && !userPreferredConnector) return void p(true);
        try {
          P(true);
          try {
            let t = await getClientSideMCPClient({
              mcpConnection: e,
              key: "test-connection",
              fn: async e => await e.getTools()
            });
            if ((0, OAuthClientSection1.D)(e)) throw new ModelResponseSection9.h("OAuth sign-in required", {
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
            if (error instanceof ModelResponseSection9.h) {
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
          if (error instanceof OAuthClientSection1.G) return void ReactHotToast.c.error(LinguiCore.f._({
            id: "I1aRhy"
          }));
          if (error instanceof McpConnectorProviderApi.G) return void ReactHotToast.c.error(LinguiCore.f._({
            id: "xKe1CJ"
          }));
          if (error instanceof OAuthClientSection1.k) {
            let {
                url
              } = e,
              {
                message
              } = error;
            ReactHotToast.c.error(LinguiCore.f._({
              id: "KAog8q",
              values: {
                mcpURL: url,
                originalErrorMessage: message
              }
            }));
            return;
          } else if (error instanceof OAuthClientSection1.v) return void ReactHotToast.c.error(LinguiCore.f._({
            id: "FvM1VE"
          }));else if (error instanceof McpConnectorClientApi.G) return void ReactHotToast.c.error(error.message || LinguiCore.f._({
            id: "xuI-s6"
          }));else if (error instanceof ModelResponseSection9.A) return void ReactHotToast.c.error(error.message);
          console.error("MCP connect error:", error), SentryBrowser.y(error), ReactHotToast.c.error(LinguiCore.f._({
            id: "DZqMMX"
          }));
        } finally {
          P(false);
        }
      }, [E, setMCPConnections, getClientSideMCPClient, userPreferredConnector, p, getMCPOAuthUtils]),
      D = (0, React.useCallback)(async ({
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
          i && (n.accessExpiredAt = (0, ChatUtilitiesApi.Xp)(r, tokenData)), await setMCPConnections(e => e.map(e => e.id === T.id ? {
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
                    {[<LoadingSpinner />, <span>{<LinguiReact.O id={"7AVlR_"} />}</span>]}
                  </div> : null, <McpConnectionAuthenticationApi.f connection={T} isConnected={"MCP_CONNECTED" === T.status} authURL={authURL} onAuthURLUsed={() => setAuthURL(null)} onAuthenticated={R} onConnect={async () => {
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
};
export { McpConnectorDialogApi };
export { OAuthClientApi, McpConnectorProviderApi, CloudTokenHookApi, DialogApi, McpSetupPanelApi, ChevronLeftIconApi, LinguiReact, CloudLoginFormApi, SidebarLayoutIconApi, DisconnectedPlugIconApi, CloudOutlineIconApi, ChatUtilitiesApi, ReactIconsLargeSolidPackApi, LoadingSpinnerApi, LinguiCore, ChatStorageSection12, ThemedButtonApi, LabeledCheckboxApi };
