import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { McpConnectorProviderApi as McpConnectorProviderApiImport } from "./McpConnectorProvider.jsx";
import { CloudTokenHookApi as CloudTokenHookApiImport } from "../account/CloudTokenHook.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ModelResponseSection6 as ModelResponseSection6Import } from "../ModelResponse.jsx";
import { ModelResponseSection9 as ModelResponseSection9Import } from "../ModelResponse.jsx";
import * as BufferPackage from "buffer";
const BufferImport = BufferPackage;
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import * as BabelRuntimeHelpersInteropRequireDefaultPackage from "@babel/runtime/helpers/interopRequireDefault";
const BabelRuntimeHelpersInteropRequireDefaultImport = BabelRuntimeHelpersInteropRequireDefaultPackage;
import { PendingCallDeduplicationApi as PendingCallDeduplicationApiImport } from "../state/PendingCallDeduplication.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { UserMcpConnectionsHookApi as UserMcpConnectionsHookApiImport } from "./UserMcpConnectionsHook.jsx";
let OAuthClientSection1;
let OAuthClientApi;
var LinguiCore = LinguiCoreImport;
var McpConnectorProviderApi = McpConnectorProviderApiImport;
var CloudTokenHookApi = CloudTokenHookApiImport;
var React = ReactImport;
var ModelResponseSection6 = ModelResponseSection6Import;
var ModelResponseSection9 = ModelResponseSection9Import;
var Buffer = BufferImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var BabelRuntimeHelpersInteropRequireDefault = BabelRuntimeHelpersInteropRequireDefaultImport;
let c = () => {
  if ("u" > typeof globalThis && globalThis.crypto) return globalThis.crypto;
  if (window.crypto) return window.crypto;
  throw Error("Crypto API not available");
};
function u(e) {
  let t;
  if ("u" > typeof btoa) t = btoa(Array.from(e, e => String.fromCharCode(e)).join(""));else if (void 0 !== Buffer.Buffer) t = Buffer.Buffer.from(e).toString("base64");else throw Error("No base64 encoding method available");
  return t.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
async function m(e) {
  let t = new TextEncoder().encode(e),
    s = c();
  if (!s.subtle) throw Error("Crypto.subtle not available");
  return u(new Uint8Array(await s.subtle.digest("SHA-256", t)));
}
class p extends Error {
  constructor(e) {
    super(e), this.name = "OAuthClientRequiredError";
  }
}
class x extends Error {
  constructor(e) {
    super(e), this.name = "OAuthClientRegistrationError";
  }
}
class f extends Error {
  constructor(e) {
    super(e), this.name = "OAuthRefreshTokenError";
  }
}
class h {
  constructor({
    fetchFn
  }) {
    this.fetchFn = fetchFn;
  }
  _startOauthFlow = async ({
    oauthInfo,
    resource,
    scopesSupported,
    userOauthClient,
    clientInfo
  }) => {
    let n,
      i,
      {
        authorization_endpoint,
        registration_endpoint,
        token_endpoint
      } = oauthInfo,
      h = scopesSupported ?? oauthInfo.scopes_supported;
    if (!n) if (userOauthClient?.clientID && userOauthClient?.clientSecret) n = {
      client_id: userOauthClient.clientID,
      client_secret: userOauthClient.clientSecret
    };else if (registration_endpoint) {
      let e = {
          redirect_uris: [clientInfo.redirectURI],
          token_endpoint_auth_method: "none",
          grant_types: ["authorization_code", "refresh_token"],
          response_types: ["code"],
          client_name: clientInfo.name,
          logo_uri: "https://www.typingmind.com/logo.png"
        },
        t = await this.fetchFn(registration_endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(e)
        });
      if (!t.ok) {
        let e = await t.clone().text();
        console.error(`OAuth client registration failed: ${t.status} ${e}`);
        let s = await t.clone().json();
        throw new x(s?.error_description || s?.error?.message || "Unable to register OAuth client with the authorization server.");
      }
      let s = await t.clone().json();
      if (s.error) if ("string" == typeof s.error) throw new x(s.error);else throw console.error("OAuth client registration error:", s.error), new x(s.error.message || "OAuth client registration failed.");
      n = s;
    } else throw new p("OAuth flow failed: missing registration endpoint. OAuth app credentials required.");
    let g = (i = new Uint8Array(32), c().getRandomValues(i), u(i)),
      b = await m(g),
      j = n.redirect_uris?.[0] ?? clientInfo.redirectURI,
      v = {
        tokenEndpoint: token_endpoint,
        clientID: n.client_id,
        clientSecret: n.client_secret,
        codeVerifier: g,
        ...(resource ? {
          resource
        } : {}),
        redirectURI: j,
        state: (0, UuidUtilitiesApi.f)(),
        oauthInfo
      },
      y = "accounts.google.com" === new URL(authorization_endpoint).hostname,
      w = {
        response_type: "code",
        client_id: n.client_id,
        redirect_uri: j,
        ...(resource ? {
          resource
        } : {}),
        code_challenge: b,
        code_challenge_method: "S256",
        state: v.state,
        ...(y ? {
          access_type: "offline",
          prompt: "consent"
        } : {})
      };
    h && h.length > 0 && (w.scope = h.join(" "));
    let uRL = new URL(authorization_endpoint);
    return Object.entries(w).forEach(([e, t]) => {
      null != t && "" !== t && uRL.searchParams.set(e, t);
    }), {
      authURL: uRL.toString(),
      oauthConfig: v,
      oauthClient: n
    };
  };
  _discoverResourceMetadata = async e => {
    let {
        origin,
        pathname,
        search
      } = new URL(e),
      r = "/" === pathname ? "" : pathname + search;
    for (let e of r ? [r, ""] : [""]) {
      let s = await this.fetchFn(`${origin}/.well-known/oauth-protected-resource${e}`).catch(() => null);
      if (!s?.ok) continue;
      let a = await s.json().catch(() => null);
      if ((e ? [origin + e] : [origin, `${origin}/`]).includes(a?.resource) && a.authorization_servers?.length > 0) return a;
    }
    return null;
  };
  getAuthURL = async ({
    mcpURL,
    responseHeaders,
    responseBodyText,
    userOauthClient,
    clientInfo
  }) => {
    let n,
      i,
      l,
      o,
      c = responseHeaders["www-authenticate"];
    if (c) try {
      n = BabelRuntimeHelpersInteropRequireDefault.parse(c);
    } catch (error) {}
    let u = n?.params?.resource_metadata,
      m = u ? await this.fetchFn(u).then(e => e.json()) : await this._discoverResourceMetadata(mcpURL);
    if (m) {
      if (l = m.resource, o = m.scopes_supported, m.authorization_endpoint && m.token_endpoint && m.registration_endpoint) i = m;else {
        let e = m.authorization_servers?.[0]?.replace(/\/$/, "");
        if (!e) throw Error("Missing auth server");
        let {
            origin,
            pathname
          } = new URL(e),
          a = "/" === pathname ? "" : pathname;
        for (let s of [`${origin}/.well-known/oauth-authorization-server${a}`, ...(a ? [e + "/.well-known/oauth-authorization-server"] : [])]) {
          let e = await this.fetchFn(s);
          if (!e.ok) continue;
          let t = await e.json().catch(() => null);
          if (t?.authorization_endpoint && t?.token_endpoint) {
            i = t;
            break;
          }
        }
      }
    } else {
      let origin = new URL(mcpURL).origin,
        s = `${origin}/.well-known/oauth-authorization-server`;
      i = await this.fetchFn(s).then(e => e.json());
    }
    if (!i) throw Error("Unable to retrieve OAuth authorization server information.");
    return await this._startOauthFlow({
      oauthInfo: i,
      resource: l,
      scopesSupported: o,
      userOauthClient,
      clientInfo
    });
  };
  handleOauthCallback = async ({
    params,
    oauthConfig
  }) => {
    let {
      code
    } = params;
    if (!code) throw Error("OAuth redirect failed: missing authorization code or state");
    if (!oauthConfig) throw Error("OAuth redirect failed: missing OAuth configuration. Did you start the OAuth flow first?");
    let {
        tokenEndpoint,
        clientID,
        clientSecret,
        codeVerifier,
        resource,
        redirectURI
      } = oauthConfig,
      d = {
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectURI,
        client_id: clientID,
        code_verifier: codeVerifier,
        ...(resource ? {
          resource
        } : {})
      };
    clientSecret && (d.client_secret = clientSecret);
    let uRLSearchParams = new URLSearchParams(d),
      u = await this.fetchFn(tokenEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: uRLSearchParams.toString()
      });
    if (!u.ok) {
      let e = await u.text();
      throw Error(`Token exchange failed: ${u.status} ${e}`);
    }
    let m = await u.json(),
      p = null,
      x = oauthConfig?.oauthInfo;
    if (x && m.access_token && (x.issuer || x.userinfo_endpoint || x.scopes_supported && x.scopes_supported.includes("openid"))) try {
      let userinfo_endpoint = x.userinfo_endpoint;
      if (!userinfo_endpoint && x.issuer) {
        let t = `${x.issuer.replace(/\/$/, "")}/.well-known/openid-configuration`;
        try {
          let s = await this.fetchFn(t);
          s.ok && 200 === s.status && (userinfo_endpoint = (await s.json()).userinfo_endpoint);
        } catch (error) {
          console.warn("Failed to fetch OpenID Connect config:", t, error);
        }
      }
      if (userinfo_endpoint) {
        let t = await this.fetchFn(userinfo_endpoint, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${m.access_token}`,
            Accept: "application/json"
          }
        });
        t.ok && 200 === t.status ? p = await t.json() : console.warn("Failed to fetch user profile:", t.status, t.statusText);
      }
    } catch (error) {
      console.warn("Error fetching OpenID user profile:", error);
    }
    return {
      tokenData: m,
      openID: p
    };
  };
  getRefreshToken = async ({
    refreshToken,
    oauthConfig
  }) => {
    if (!oauthConfig.tokenEndpoint) throw Error("No token endpoint available for refresh");
    let s = {
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: oauthConfig.clientID,
      ...(oauthConfig.resource ? {
        resource: oauthConfig.resource
      } : {})
    };
    oauthConfig.clientSecret && (s.client_secret = oauthConfig.clientSecret);
    let uRLSearchParams = new URLSearchParams(s),
      r = await this.fetchFn(oauthConfig.tokenEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: uRLSearchParams.toString()
      });
    if (!r.ok) {
      let e = await r.text();
      throw new f(`Token refresh failed: ${r.status} ${e}`);
    }
    return {
      refresh_token: refreshToken,
      ...(await r.json())
    };
  };
}
OAuthClientSection1 = {
  $: h,
  k: x,
  G: p,
  v: f,
  D: ({
    userOauthClient,
    tokenData
  }) => !!(userOauthClient?.clientID && userOauthClient?.clientSecret && !tokenData?.access_token)
};
var PendingCallDeduplicationApi = PendingCallDeduplicationApiImport;
let b = new Map();
import { handleClientInfoMcpConnection } from "./OAuthClientParts/handleClientInfoMcpConnection.jsx";
var LocalStateApi = LocalStateApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UserMcpConnectionsHookApi = UserMcpConnectionsHookApiImport;
let useUserPreferredConnectorID = (0, LocalStateApi.f)("useUserPreferredConnectorID");
let _ = {};
OAuthClientApi = {
  f: function () {
    let [e, i, l, o] = (0, UserMcpConnectionsHookApi.f)(),
      [userPreferredConnectorID, setUserPreferredConnectorID] = useUserPreferredConnectorID(""),
      {
        mcpConnectFetch,
        getReadyStatus
      } = (0, McpConnectorProviderApi.x)(),
      {
        cloudTokenPayload
      } = (0, CloudTokenHookApi.f)(),
      x = (0, React.useCallback)(() => [{
        id: "MCP_CONNECTOR_TM_CLOUD",
        name: "TypingMind Cloud",
        description: LinguiCore.f._({
          id: "TIC0rO"
        }),
        fetchFn: ChatUtilitiesApi.ju,
        getReadyStatus: async () => cloudTokenPayload?.user
      }, {
        id: "MCP_CONNECTOR_PRIVATE",
        name: LinguiCore.f._({
          id: "DXN96h"
        }),
        description: LinguiCore.f._({
          id: "gfp0Pp"
        }),
        fetchFn: mcpConnectFetch,
        getReadyStatus: async () => await getReadyStatus()
      }], [mcpConnectFetch, getReadyStatus, cloudTokenPayload]),
      f = (0, React.useCallback)(e => x().find(t => t.id === e), [x]),
      g = (0, React.useMemo)(() => userPreferredConnectorID ? f(userPreferredConnectorID) : null, [userPreferredConnectorID, f]),
      b = (0, React.useCallback)(e => {
        let s = f(e.connectorID || userPreferredConnectorID);
        if (!s) throw new ModelResponseSection6.g(LinguiCore.f._({
          id: "5hyMKr"
        }));
        return s.fetchFn;
      }, [f, userPreferredConnectorID]),
      v = (0, React.useCallback)(e => new h({
        fetchFn: b(e)
      }), [b]);
    return {
      getClientSideMCPClient: (0, React.useCallback)(async ({
        mcpConnection,
        key,
        autoDisconnect = true,
        fn: a
      }) => {
        let r = `k=${key}:c=${mcpConnection.id}`,
          n = (0, ChatUtilitiesApi.t5)(),
          l = b(mcpConnection),
          d = await handleClientInfoMcpConnection({
            mcpConnection,
            getLatestMCPConnection: async () => (await o()).find(t => t.id === mcpConnection.id),
            clientInfo: n,
            fetchFn: l,
            onTokenRefreshed: async t => {
              let s = new Date().toISOString();
              await i(a => a.map(a => a.id === mcpConnection.id ? {
                ...a,
                tokenData: t,
                tokenCreatedAt: s
              } : a));
            },
            saveSessionData: async e => {
              _[r] = e;
            },
            getSessionData: async () => _[r]
          }),
          c = await a(d);
        return autoDisconnect && d.disconnect(), c;
      }, [b, i, o]),
      mcpConnections: e,
      setMCPConnections: i,
      userPreferredConnector: g,
      setUserPreferredConnectorID,
      getAvailableConnectors: x,
      getConnectorByID: f,
      getMCPOAuthUtils: v
    };
  }
};
export { OAuthClientApi, OAuthClientSection1 };
export { h, ModelResponseSection9, PendingCallDeduplicationApi, b, f, ModelResponseSection6 };
