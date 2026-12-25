import { i18n } from "@lingui/core";
import { useMcpConnector } from "./McpConnectorProvider.jsx";
import { useCloudToken } from "../account/CloudTokenHook.jsx";
import { useCallback, useMemo } from "react";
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
const getCrypto = () => {
  if (typeof globalThis !== "undefined" && globalThis.crypto)
    return globalThis.crypto;
  if (window.crypto) return window.crypto;
  throw Error("Crypto API not available");
};
function toBase64Url(source) {
  let text;
  if (typeof btoa !== "undefined")
    text = btoa(
      Array.from(source, (item) => String.fromCharCode(item)).join(""),
    );
  else if (Buffer.Buffer !== undefined)
    text = Buffer.Buffer.from(source).toString("base64");
  else throw Error("No base64 encoding method available");
  return text.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
async function sha256Digest(codeVerifier) {
  const encoded = new TextEncoder().encode(codeVerifier);
  const crypto = getCrypto();
  if (!crypto.subtle) throw Error("Crypto.subtle not available");
  return toBase64Url(
    new Uint8Array(await crypto.subtle.digest("SHA-256", encoded)),
  );
}
class OAuthClientRequiredError extends Error {
  constructor(message) {
    super(message);
    this.name = "OAuthClientRequiredError";
  }
}
class OAuthClientRegistrationError extends Error {
  constructor(message) {
    super(message);
    this.name = "OAuthClientRegistrationError";
  }
}
class OAuthRefreshTokenError extends Error {
  constructor(message) {
    super(message);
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
    let options;
    const { authorization_endpoint, registration_endpoint, token_endpoint } =
      oauthInfo;
    const items = scopesSupported ?? oauthInfo.scopes_supported;
    if (!options) {
      if (userOauthClient?.clientID && userOauthClient?.clientSecret)
        options = {
          client_id: userOauthClient.clientID,
          client_secret: userOauthClient.clientSecret,
        };
      else if (registration_endpoint) {
        const registrationRequest = {
          redirect_uris: [clientInfo.redirectURI],
          token_endpoint_auth_method: "none",
          grant_types: ["authorization_code", "refresh_token"],
          response_types: ["code"],
          client_name: clientInfo.name,
          logo_uri: "https://www.typingmind.com/logo.png",
        };
        const response = await this.fetchFn(registration_endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(registrationRequest),
        });
        if (!response.ok) {
          const text = await response.clone().text();
          console.error(
            `OAuth client registration failed: ${response.status} ${text}`,
          );
          const data = await response.clone().json();
          throw new OAuthClientRegistrationError(
            data?.error_description ||
              data?.error?.message ||
              "Unable to register OAuth client with the authorization server.",
          );
        }
        const responseData = await response.clone().json();
        if (responseData.error) {
          if (typeof responseData.error == "string")
            throw new OAuthClientRegistrationError(responseData.error);
          else {
            console.error(
              "OAuth client registration error:",
              responseData.error,
            );
            throw new OAuthClientRegistrationError(
              responseData.error.message || "OAuth client registration failed.",
            );
          }
        }
        options = responseData;
      } else
        throw new OAuthClientRequiredError(
          "OAuth flow failed: missing registration endpoint. OAuth app credentials required.",
        );
    }
    const source = new Uint8Array(32);
    getCrypto().getRandomValues(source);
    const codeVerifier = toBase64Url(source);
    const callback3Result = await sha256Digest(codeVerifier);
    const redirectURI = options.redirect_uris?.[0] ?? clientInfo.redirectURI;
    const oauthConfig = {
      tokenEndpoint: token_endpoint,
      clientID: options.client_id,
      clientSecret: options.client_secret,
      codeVerifier,
      ...(resource
        ? {
            resource,
          }
        : {}),
      redirectURI,
      state: uuidv4(),
      oauthInfo,
    };
    const matches =
      new URL(authorization_endpoint).hostname === "accounts.google.com";
    const authorizationParams = {
      response_type: "code",
      client_id: options.client_id,
      redirect_uri: redirectURI,
      ...(resource
        ? {
            resource,
          }
        : {}),
      code_challenge: callback3Result,
      code_challenge_method: "S256",
      state: oauthConfig.state,
      ...(matches
        ? {
            access_type: "offline",
            prompt: "consent",
          }
        : {}),
    };
    if (items && items.length > 0) {
      authorizationParams.scope = items.join(" ");
    }
    const uRL = new URL(authorization_endpoint);
    Object.entries(authorizationParams).forEach(([key, paramValue]) => {
      if (paramValue != null && paramValue !== "") {
        uRL.searchParams.set(key, paramValue);
      }
    });
    return {
      authURL: uRL.toString(),
      oauthConfig,
      oauthClient: options,
    };
  };
  _discoverResourceMetadata = async (url) => {
    const { origin, pathname, search } = new URL(url);
    const text = pathname === "/" ? "" : pathname + search;
    for (const item of text ? [text, ""] : [""]) {
      const response = await this.fetchFn(
        `${origin}/.well-known/oauth-protected-resource${item}`,
      ).catch(() => null);
      if (!response?.ok) continue;
      const responseData = await response.json().catch(() => null);
      if (
        (item ? [origin + item] : [origin, `${origin}/`]).includes(
          responseData?.resource,
        ) &&
        responseData.authorization_servers?.length > 0
      )
        return responseData;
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
    let authHeader;
    let oauthInfo;
    let resource;
    let scopes_supported;
    const responseHeader = responseHeaders["www-authenticate"];
    if (responseHeader) {
      try {
        authHeader = AuthHeader.parse(responseHeader);
      } catch (error) {}
    }
    const resource_metadata = authHeader?.params?.resource_metadata;
    const responseData = resource_metadata
      ? await this.fetchFn(resource_metadata).then((result) => result.json())
      : await this._discoverResourceMetadata(mcpURL);
    if (responseData) {
      resource = responseData.resource;
      scopes_supported = responseData.scopes_supported;
      if (
        responseData.authorization_endpoint &&
        responseData.token_endpoint &&
        responseData.registration_endpoint
      )
        oauthInfo = responseData;
      else {
        const replaced = responseData.authorization_servers?.[0]?.replace(
          /\/$/,
          "",
        );
        if (!replaced) throw Error("Missing auth server");
        const { origin, pathname } = new URL(replaced);
        const text = pathname === "/" ? "" : pathname;
        for (const item of [
          `${origin}/.well-known/oauth-authorization-server${text}`,
          ...(text
            ? [replaced + "/.well-known/oauth-authorization-server"]
            : []),
        ]) {
          const response = await this.fetchFn(item);
          if (!response.ok) continue;
          const responseData = await response.json().catch(() => null);
          if (
            responseData?.authorization_endpoint &&
            responseData?.token_endpoint
          ) {
            oauthInfo = responseData;
            break;
          }
        }
      }
    } else {
      const origin = new URL(mcpURL).origin;
      const text = `${origin}/.well-known/oauth-authorization-server`;
      oauthInfo = await this.fetchFn(text).then((result) => result.json());
    }
    if (!oauthInfo)
      throw Error("Unable to retrieve OAuth authorization server information.");
    return await this._startOauthFlow({
      oauthInfo,
      resource,
      scopesSupported: scopes_supported,
      userOauthClient,
      clientInfo,
    });
  };
  handleOauthCallback = async ({ params, oauthConfig }) => {
    const { code } = params;
    if (!code)
      throw Error("OAuth redirect failed: missing authorization code or state");
    if (!oauthConfig)
      throw Error(
        "OAuth redirect failed: missing OAuth configuration. Did you start the OAuth flow first?",
      );
    const {
      tokenEndpoint,
      clientID,
      clientSecret,
      codeVerifier,
      resource,
      redirectURI,
    } = oauthConfig;
    const options = {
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
    if (clientSecret) {
      options.client_secret = clientSecret;
    }
    const uRLSearchParams = new URLSearchParams(options);
    const response = await this.fetchFn(tokenEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: uRLSearchParams.toString(),
    });
    if (!response.ok) {
      const text = await response.text();
      throw Error(`Token exchange failed: ${response.status} ${text}`);
    }
    const data = await response.json();
    let responseData = null;
    const oauthInfo = oauthConfig?.oauthInfo;
    if (
      oauthInfo &&
      data.access_token &&
      (oauthInfo.issuer ||
        oauthInfo.userinfo_endpoint ||
        (oauthInfo.scopes_supported &&
          oauthInfo.scopes_supported.includes("openid")))
    ) {
      try {
        let userinfo_endpoint = oauthInfo.userinfo_endpoint;
        if (!userinfo_endpoint && oauthInfo.issuer) {
          const text = `${oauthInfo.issuer.replace(/\/$/, "")}/.well-known/openid-configuration`;
          try {
            const response = await this.fetchFn(text);
            if (response.ok && response.status === 200) {
              userinfo_endpoint = (await response.json()).userinfo_endpoint;
            }
          } catch (error) {
            console.warn("Failed to fetch OpenID Connect config:", text, error);
          }
        }
        if (userinfo_endpoint) {
          const response = await this.fetchFn(userinfo_endpoint, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${data.access_token}`,
              Accept: "application/json",
            },
          });
          if (response.ok && response.status === 200) {
            responseData = await response.json();
          } else {
            console.warn(
              "Failed to fetch user profile:",
              response.status,
              response.statusText,
            );
          }
        }
      } catch (error) {
        console.warn("Error fetching OpenID user profile:", error);
      }
    }
    return {
      tokenData: data,
      openID: responseData,
    };
  };
  getRefreshToken = async ({ refreshToken, oauthConfig }) => {
    if (!oauthConfig.tokenEndpoint)
      throw Error("No token endpoint available for refresh");
    const options = {
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: oauthConfig.clientID,
      ...(oauthConfig.resource
        ? {
            resource: oauthConfig.resource,
          }
        : {}),
    };
    if (oauthConfig.clientSecret) {
      options.client_secret = oauthConfig.clientSecret;
    }
    const uRLSearchParams = new URLSearchParams(options);
    const response = await this.fetchFn(oauthConfig.tokenEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: uRLSearchParams.toString(),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new OAuthRefreshTokenError(
        `Token refresh failed: ${response.status} ${text}`,
      );
    }
    return {
      refresh_token: refreshToken,
      ...(await response.json()),
    };
  };
}
const needsOAuthAuthorization = ({ userOauthClient, tokenData }) =>
  !!(
    userOauthClient?.clientID &&
    userOauthClient?.clientSecret &&
    !tokenData?.access_token
  );
const pendingOAuthCalls = new Map();
import { handleClientInfoMcpConnection } from "./OAuthClientParts/handleClientInfoMcpConnection.jsx";
const useUserPreferredConnectorID = createPersistedState(
  "useUserPreferredConnectorID",
);
const _ = {};
function useMcpClients() {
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
        fetchFn: ChatUtilities_ju,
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
        const handleClientInfoMcpConnectionResult =
          await handleClientInfoMcpConnection({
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
              _[text] = sessionData;
            },
            getSessionData: async () => _[text],
          });
        const result = await fn(handleClientInfoMcpConnectionResult);
        if (autoDisconnect) {
          handleClientInfoMcpConnectionResult.disconnect();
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
export { OAuthFlowClient, pendingOAuthCalls, OAuthRefreshTokenError as f };
export {
  needsOAuthAuthorization,
  OAuthClientRequiredError,
  OAuthClientRegistrationError,
  OAuthRefreshTokenError,
};
export { useMcpClients };
