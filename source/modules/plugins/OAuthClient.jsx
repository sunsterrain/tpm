import { i18n } from "@lingui/core";
import { useMcpConnector } from "./McpConnectorProvider.jsx";
import { useCloudToken } from "../account/CloudTokenHook.jsx";
import * as React from "react";
import { NoMCPConnectorError } from "../ModelResponse.jsx";
import * as Buffer from "buffer";
import { v4 as uuidv4 } from "uuid";
import * as AuthHeader from "auth-header";
import "../state/PendingCallDeduplication.jsx";
import { createPersistedState } from "../LocalState.jsx";
import {
  mcpConnectFetch as ChatUtilities_ju,
  getOAuthClientMetadata,
} from "../ChatUtilities.jsx";
import { useUserMcpConnections } from "./UserMcpConnectionsHook.jsx";
let callback = () => {
  if ("u" > typeof globalThis && globalThis.crypto) return globalThis.crypto;
  if (window.crypto) return window.crypto;
  throw Error("Crypto API not available");
};
function callback2(source) {
  let text;
  if ("u" > typeof btoa)
    text = btoa(
      Array.from(source, (item) => String.fromCharCode(item)).join(""),
    );
  else if (Buffer.Buffer !== undefined)
    text = Buffer.Buffer.from(source).toString("base64");
  else throw Error("No base64 encoding method available");
  return text.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
async function callback3(value) {
  let encoded = new TextEncoder().encode(value),
    callbackResult = callback();
  if (!callbackResult.subtle) throw Error("Crypto.subtle not available");
  return callback2(
    new Uint8Array(await callbackResult.subtle.digest("SHA-256", encoded)),
  );
}
class OAuthClientRequiredError extends Error {
  constructor(value) {
    super(value);
    this.name = "OAuthClientRequiredError";
  }
}
class OAuthClientRegistrationError extends Error {
  constructor(value) {
    super(value);
    this.name = "OAuthClientRegistrationError";
  }
}
class OAuthRefreshTokenError extends Error {
  constructor(value) {
    super(value);
    this.name = "OAuthRefreshTokenError";
  }
}
class OAuthFlowClient {
  constructor({ fetchFn }) {
    this.fetchFn = fetchFn;
  }
  _startOauthFlow = async ({
    oauthInfo,
    resource,
    scopesSupported,
    userOauthClient,
    clientInfo,
  }) => {
    let options,
      source,
      { authorization_endpoint, registration_endpoint, token_endpoint } =
        oauthInfo,
      items = scopesSupported ?? oauthInfo.scopes_supported;
    if (!options)
      if (userOauthClient?.clientID && userOauthClient?.clientSecret)
        options = {
          client_id: userOauthClient.clientID,
          client_secret: userOauthClient.clientSecret,
        };
      else if (registration_endpoint) {
        let value = {
            redirect_uris: [clientInfo.redirectURI],
            token_endpoint_auth_method: "none",
            grant_types: ["authorization_code", "refresh_token"],
            response_types: ["code"],
            client_name: clientInfo.name,
            logo_uri: "https://www.typingmind.com/logo.png",
          },
          value2 = await this.fetchFn(registration_endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(value),
          });
        if (!value2.ok) {
          let text = await value2.clone().text();
          console.error(
            `OAuth client registration failed: ${value2.status} ${text}`,
          );
          let data = await value2.clone().json();
          throw new OAuthClientRegistrationError(
            data?.error_description ||
              data?.error?.message ||
              "Unable to register OAuth client with the authorization server.",
          );
        }
        let data2 = await value2.clone().json();
        if (data2.error)
          if (typeof data2.error == "string")
            throw new OAuthClientRegistrationError(data2.error);
          else {
            console.error("OAuth client registration error:", data2.error);
            throw new OAuthClientRegistrationError(
              data2.error.message || "OAuth client registration failed.",
            );
          }
        options = data2;
      } else
        throw new OAuthClientRequiredError(
          "OAuth flow failed: missing registration endpoint. OAuth app credentials required.",
        );
    let value3 =
        ((source = new Uint8Array(32)),
        callback().getRandomValues(source),
        callback2(source)),
      callback3Result = await callback3(value3),
      value4 = options.redirect_uris?.[0] ?? clientInfo.redirectURI,
      options2 = {
        tokenEndpoint: token_endpoint,
        clientID: options.client_id,
        clientSecret: options.client_secret,
        codeVerifier: value3,
        ...(resource
          ? {
              resource,
            }
          : {}),
        redirectURI: value4,
        state: uuidv4(),
        oauthInfo,
      },
      matches =
        new URL(authorization_endpoint).hostname === "accounts.google.com",
      record = {
        response_type: "code",
        client_id: options.client_id,
        redirect_uri: value4,
        ...(resource
          ? {
              resource,
            }
          : {}),
        code_challenge: callback3Result,
        code_challenge_method: "S256",
        state: options2.state,
        ...(matches
          ? {
              access_type: "offline",
              prompt: "consent",
            }
          : {}),
      };
    items && items.length > 0 && (record.scope = items.join(" "));
    let uRL = new URL(authorization_endpoint);
    Object.entries(record).forEach(([value, value2]) => {
      value2 != null && value2 !== "" && uRL.searchParams.set(value, value2);
    });
    return {
      authURL: uRL.toString(),
      oauthConfig: options2,
      oauthClient: options,
    };
  };
  _discoverResourceMetadata = async (url) => {
    let { origin, pathname, search } = new URL(url),
      text = pathname === "/" ? "" : pathname + search;
    for (let item of text ? [text, ""] : [""]) {
      let value = await this.fetchFn(
        `${origin}/.well-known/oauth-protected-resource${item}`,
      ).catch(() => null);
      if (!value?.ok) continue;
      let value2 = await value.json().catch(() => null);
      if (
        (item ? [origin + item] : [origin, `${origin}/`]).includes(
          value2?.resource,
        ) &&
        value2.authorization_servers?.length > 0
      )
        return value2;
    }
    return null;
  };
  getAuthURL = async ({
    mcpURL,
    responseHeaders,
    responseBodyText,
    userOauthClient,
    clientInfo,
  }) => {
    let value,
      value2,
      resource,
      scopes_supported,
      responseHeader = responseHeaders["www-authenticate"];
    if (responseHeader)
      try {
        value = AuthHeader.parse(responseHeader);
      } catch (error) {}
    let resource_metadata = value?.params?.resource_metadata,
      value3 = resource_metadata
        ? await this.fetchFn(resource_metadata).then((result) => result.json())
        : await this._discoverResourceMetadata(mcpURL);
    if (value3) {
      resource = value3.resource;
      scopes_supported = value3.scopes_supported;
      if (
        value3.authorization_endpoint &&
        value3.token_endpoint &&
        value3.registration_endpoint
      )
        value2 = value3;
      else {
        let replaced = value3.authorization_servers?.[0]?.replace(/\/$/, "");
        if (!replaced) throw Error("Missing auth server");
        let { origin, pathname } = new URL(replaced),
          text = pathname === "/" ? "" : pathname;
        for (let item of [
          `${origin}/.well-known/oauth-authorization-server${text}`,
          ...(text
            ? [replaced + "/.well-known/oauth-authorization-server"]
            : []),
        ]) {
          let value4 = await this.fetchFn(item);
          if (!value4.ok) continue;
          let value5 = await value4.json().catch(() => null);
          if (value5?.authorization_endpoint && value5?.token_endpoint) {
            value2 = value5;
            break;
          }
        }
      }
    } else {
      let origin = new URL(mcpURL).origin,
        text = `${origin}/.well-known/oauth-authorization-server`;
      value2 = await this.fetchFn(text).then((result) => result.json());
    }
    if (!value2)
      throw Error("Unable to retrieve OAuth authorization server information.");
    return await this._startOauthFlow({
      oauthInfo: value2,
      resource: resource,
      scopesSupported: scopes_supported,
      userOauthClient,
      clientInfo,
    });
  };
  handleOauthCallback = async ({ params, oauthConfig }) => {
    let { code } = params;
    if (!code)
      throw Error("OAuth redirect failed: missing authorization code or state");
    if (!oauthConfig)
      throw Error(
        "OAuth redirect failed: missing OAuth configuration. Did you start the OAuth flow first?",
      );
    let {
        tokenEndpoint,
        clientID,
        clientSecret,
        codeVerifier,
        resource,
        redirectURI,
      } = oauthConfig,
      options = {
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectURI,
        client_id: clientID,
        code_verifier: codeVerifier,
        ...(resource
          ? {
              resource,
            }
          : {}),
      };
    clientSecret && (options.client_secret = clientSecret);
    let uRLSearchParams = new URLSearchParams(options),
      value = await this.fetchFn(tokenEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: uRLSearchParams.toString(),
      });
    if (!value.ok) {
      let text = await value.text();
      throw Error(`Token exchange failed: ${value.status} ${text}`);
    }
    let data = await value.json(),
      value2 = null,
      oauthInfo = oauthConfig?.oauthInfo;
    if (
      oauthInfo &&
      data.access_token &&
      (oauthInfo.issuer ||
        oauthInfo.userinfo_endpoint ||
        (oauthInfo.scopes_supported &&
          oauthInfo.scopes_supported.includes("openid")))
    )
      try {
        let userinfo_endpoint = oauthInfo.userinfo_endpoint;
        if (!userinfo_endpoint && oauthInfo.issuer) {
          let text = `${oauthInfo.issuer.replace(/\/$/, "")}/.well-known/openid-configuration`;
          try {
            let value3 = await this.fetchFn(text);
            value3.ok &&
              value3.status === 200 &&
              (userinfo_endpoint = (await value3.json()).userinfo_endpoint);
          } catch (error) {
            console.warn("Failed to fetch OpenID Connect config:", text, error);
          }
        }
        if (userinfo_endpoint) {
          let value3 = await this.fetchFn(userinfo_endpoint, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${data.access_token}`,
              Accept: "application/json",
            },
          });
          value3.ok && value3.status === 200
            ? (value2 = await value3.json())
            : console.warn(
                "Failed to fetch user profile:",
                value3.status,
                value3.statusText,
              );
        }
      } catch (error) {
        console.warn("Error fetching OpenID user profile:", error);
      }
    return {
      tokenData: data,
      openID: value2,
    };
  };
  getRefreshToken = async ({ refreshToken, oauthConfig }) => {
    if (!oauthConfig.tokenEndpoint)
      throw Error("No token endpoint available for refresh");
    let options = {
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: oauthConfig.clientID,
      ...(oauthConfig.resource
        ? {
            resource: oauthConfig.resource,
          }
        : {}),
    };
    oauthConfig.clientSecret &&
      (options.client_secret = oauthConfig.clientSecret);
    let uRLSearchParams = new URLSearchParams(options),
      value = await this.fetchFn(oauthConfig.tokenEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: uRLSearchParams.toString(),
      });
    if (!value.ok) {
      let text = await value.text();
      throw new OAuthRefreshTokenError(
        `Token refresh failed: ${value.status} ${text}`,
      );
    }
    return {
      refresh_token: refreshToken,
      ...(await value.json()),
    };
  };
}
const needsOAuthAuthorization = ({ userOauthClient, tokenData }) =>
  !!(
    userOauthClient?.clientID &&
    userOauthClient?.clientSecret &&
    !tokenData?.access_token
  );
let pendingOAuthCalls = new Map();
import { handleClientInfoMcpConnection } from "./OAuthClientParts/handleClientInfoMcpConnection.jsx";
let useUserPreferredConnectorID = createPersistedState(
  "useUserPreferredConnectorID",
);
let _ = {};
function useMcpClients() {
  let [value, callback4, value2, callback5] = useUserMcpConnections(),
    [userPreferredConnectorID, setUserPreferredConnectorID] =
      useUserPreferredConnectorID(""),
    { mcpConnectFetch, getReadyStatus } = useMcpConnector(),
    { cloudTokenPayload } = useCloudToken(),
    callback6 = React.useCallback(
      () => [
        {
          id: "MCP_CONNECTOR_TM_CLOUD",
          name: "TypingMind Cloud",
          description: i18n._({
            id: "TIC0rO",
          }),
          fetchFn: ChatUtilities_ju,
          getReadyStatus: async () => cloudTokenPayload?.user,
        },
        {
          id: "MCP_CONNECTOR_PRIVATE",
          name: i18n._({
            id: "DXN96h",
          }),
          description: i18n._({
            id: "gfp0Pp",
          }),
          fetchFn: mcpConnectFetch,
          getReadyStatus: async () => await getReadyStatus(),
        },
      ],
      [mcpConnectFetch, getReadyStatus, cloudTokenPayload],
    ),
    callback7 = React.useCallback(
      (value3) => callback6().find((item) => item.id === value3),
      [callback6],
    ),
    value4 = React.useMemo(
      () =>
        userPreferredConnectorID ? callback7(userPreferredConnectorID) : null,
      [userPreferredConnectorID, callback7],
    ),
    callback8 = React.useCallback(
      (value3) => {
        let callback7Result = callback7(
          value3.connectorID || userPreferredConnectorID,
        );
        if (!callback7Result)
          throw new NoMCPConnectorError(
            i18n._({
              id: "5hyMKr",
            }),
          );
        return callback7Result.fetchFn;
      },
      [callback7, userPreferredConnectorID],
    ),
    value5 = React.useCallback(
      (value3) =>
        new OAuthFlowClient({
          fetchFn: callback8(value3),
        }),
      [callback8],
    );
  return {
    getClientSideMCPClient: React.useCallback(
      async ({ mcpConnection, key, autoDisconnect = true, fn: fn }) => {
        let text = `k=${key}:c=${mcpConnection.id}`,
          oAuthClientMetadata = getOAuthClientMetadata(),
          callback8Result = callback8(mcpConnection),
          handleClientInfoMcpConnectionResult =
            await handleClientInfoMcpConnection({
              mcpConnection,
              getLatestMCPConnection: async () =>
                (await callback5()).find(
                  (item) => item.id === mcpConnection.id,
                ),
              clientInfo: oAuthClientMetadata,
              fetchFn: callback8Result,
              onTokenRefreshed: async (value3) => {
                let value6 = new Date().toISOString();
                await callback4((items) =>
                  items.map((item) =>
                    item.id === mcpConnection.id
                      ? {
                          ...item,
                          tokenData: value3,
                          tokenCreatedAt: value6,
                        }
                      : item,
                  ),
                );
              },
              saveSessionData: async (value3) => {
                _[text] = value3;
              },
              getSessionData: async () => _[text],
            }),
          value7 = await fn(handleClientInfoMcpConnectionResult);
        autoDisconnect && handleClientInfoMcpConnectionResult.disconnect();
        return value7;
      },
      [callback8, callback4, callback5],
    ),
    mcpConnections: value,
    setMCPConnections: callback4,
    userPreferredConnector: value4,
    setUserPreferredConnectorID,
    getAvailableConnectors: callback6,
    getConnectorByID: callback7,
    getMCPOAuthUtils: value5,
  };
}
export { OAuthFlowClient, pendingOAuthCalls, OAuthRefreshTokenError as f };
export {
  needsOAuthAuthorization,
  OAuthClientRequiredError,
  OAuthClientRegistrationError,
  OAuthRefreshTokenError,
};
export { useMcpClients };
