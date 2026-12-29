import type { Message } from "../../shared/types";
import * as Buffer from "buffer";
import { v4 as uuidv4 } from "uuid";
import * as AuthHeader from "auth-header";

const getCrypto = () => {
  if (typeof globalThis !== "undefined" && globalThis.crypto) return globalThis.crypto;
  if (window.crypto) return window.crypto;
  throw Error("Crypto API not available");
};

function toBase64Url(source: Uint8Array<ArrayBuffer>) {
  let encoded;
  if (typeof btoa !== "undefined")
    encoded = btoa(Array.from(source, (item) => String.fromCharCode(item)).join(""));
  else if (Buffer.Buffer !== undefined) encoded = Buffer.Buffer.from(source).toString("base64");
  else throw Error("No base64 encoding method available");
  return encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

async function sha256Digest(codeVerifier: string) {
  const encoded = new TextEncoder().encode(codeVerifier);
  const crypto = getCrypto();
  if (!crypto.subtle) throw Error("Crypto.subtle not available");
  return toBase64Url(new Uint8Array(await crypto.subtle.digest("SHA-256", encoded)));
}

export class OAuthClientRequiredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OAuthClientRequiredError";
  }
}

export class OAuthClientRegistrationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OAuthClientRegistrationError";
  }
}

export class OAuthRefreshTokenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OAuthRefreshTokenError";
  }
}

export class OAuthFlowClient {
  declare fetchFn: (...args: any[]) => any;

  constructor({ fetchFn }: { fetchFn: typeof fetch }) {
    this.fetchFn = fetchFn;
  }
  _startOauthFlow = async ({
    oauthInfo,
    resource,
    scopesSupported,
    userOauthClient,
    clientInfo,
  }: {
    oauthInfo: any;
    resource: any;
    scopesSupported: any;
    userOauthClient: any;
    clientInfo: { name: string; title: string; version: string; redirectURI: string; protocolVersion: string; };
  }) => {
    let oauthClient;
    const { authorization_endpoint, registration_endpoint, token_endpoint } = oauthInfo;
    const scopes = scopesSupported ?? oauthInfo.scopes_supported;
    if (!oauthClient) {
      if (userOauthClient?.clientID && userOauthClient?.clientSecret)
        oauthClient = {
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
          const errorText = await response.clone().text();
          console.error(`OAuth client registration failed: ${response.status} ${errorText}`);
          const json = await response.clone().json();
          throw new OAuthClientRegistrationError(
            json?.error_description ||
              json?.error?.message ||
              "Unable to register OAuth client with the authorization server.",
          );
        }
        const responseData = await response.clone().json();
        if (responseData.error) {
          if (typeof responseData.error == "string")
            throw new OAuthClientRegistrationError(responseData.error);
          else {
            console.error("OAuth client registration error:", responseData.error);
            throw new OAuthClientRegistrationError(
              responseData.error.message || "OAuth client registration failed.",
            );
          }
        }
        oauthClient = responseData;
      } else
        throw new OAuthClientRequiredError(
          "OAuth flow failed: missing registration endpoint. OAuth app credentials required.",
        );
    }
    const source = new Uint8Array(32);
    getCrypto().getRandomValues(source);
    const codeVerifier = toBase64Url(source);
    const codeVerifierDigest = await sha256Digest(codeVerifier);
    const redirectURI = oauthClient.redirect_uris?.[0] ?? clientInfo.redirectURI;
    const oauthConfig = {
      tokenEndpoint: token_endpoint,
      clientID: oauthClient.client_id,
      clientSecret: oauthClient.client_secret,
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
    const isGoogleOAuth = new URL(authorization_endpoint).hostname === "accounts.google.com";
    const authorizationParams: any = {
      response_type: "code",
      client_id: oauthClient.client_id,
      redirect_uri: redirectURI,
      ...(resource
        ? {
            resource,
          }
        : {}),
      code_challenge: codeVerifierDigest,
      code_challenge_method: "S256",
      state: oauthConfig.state,
      ...(isGoogleOAuth
        ? {
            access_type: "offline",
            prompt: "consent",
          }
        : {}),
    };
    if (scopes && scopes.length > 0) {
      authorizationParams.scope = scopes.join(" ");
    }
    const parsedURL = new URL(authorization_endpoint);
    Object.entries<any>(authorizationParams).forEach(([key, paramValue]) => {
      if (paramValue != null && paramValue !== "") {
        parsedURL.searchParams.set(key, paramValue);
      }
    });
    return {
      authURL: parsedURL.toString(),
      oauthConfig,
      oauthClient,
    };
  };
  _discoverResourceMetadata = async (url: string) => {
    const { origin, pathname, search } = new URL(url);
    const resourcePath = pathname === "/" ? "" : pathname + search;
    for (const item of resourcePath ? [resourcePath, ""] : [""]) {
      const response = await this.fetchFn(
        `${origin}/.well-known/oauth-protected-resource${item}`,
      ).catch(() => null);
      if (!response?.ok) continue;
      const responseData = await response.json().catch(() => null);
      if (
        (item ? [origin + item] : [origin, `${origin}/`]).includes(responseData?.resource) &&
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
  }: {
    mcpURL: string;
    responseHeaders: any;
    responseBodyText: any;
    userOauthClient: any;
    clientInfo: { name: string; title: string; version: string; redirectURI: string; protocolVersion: string; };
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
      ? await this.fetchFn(resource_metadata).then((result: any) => result.json())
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
        const authorizationServerURL = responseData.authorization_servers?.[0]?.replace(/\/$/, "");
        if (!authorizationServerURL) throw Error("Missing auth server");
        const { origin, pathname } = new URL(authorizationServerURL);
        const issuerPath = pathname === "/" ? "" : pathname;
        for (const item of [
          `${origin}/.well-known/oauth-authorization-server${issuerPath}`,
          ...(issuerPath
            ? [authorizationServerURL + "/.well-known/oauth-authorization-server"]
            : []),
        ]) {
          const response = await this.fetchFn(item);
          if (!response.ok) continue;
          const responseData = await response.json().catch(() => null);
          if (responseData?.authorization_endpoint && responseData?.token_endpoint) {
            oauthInfo = responseData;
            break;
          }
        }
      }
    } else {
      const origin = new URL(mcpURL).origin;
      const metadataURL = `${origin}/.well-known/oauth-authorization-server`;
      oauthInfo = await this.fetchFn(metadataURL).then((result: any) => result.json());
    }
    if (!oauthInfo) throw Error("Unable to retrieve OAuth authorization server information.");
    return await this._startOauthFlow({
      oauthInfo,
      resource,
      scopesSupported: scopes_supported,
      userOauthClient,
      clientInfo,
    });
  };
  handleOauthCallback = async ({
    params,
    oauthConfig,
  }: {
    params: Record<string, any>;
    oauthConfig: any;
  }) => {
    const { code } = params;
    if (!code) throw Error("OAuth redirect failed: missing authorization code or state");
    if (!oauthConfig)
      throw Error(
        "OAuth redirect failed: missing OAuth configuration. Did you start the OAuth flow first?",
      );
    const { tokenEndpoint, clientID, clientSecret, codeVerifier, resource, redirectURI } =
      oauthConfig;
    const tokenParams: any = {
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
      tokenParams.client_secret = clientSecret;
    }
    const urlSearchParams = new URLSearchParams(tokenParams);
    const response = await this.fetchFn(tokenEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: urlSearchParams.toString(),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw Error(`Token exchange failed: ${response.status} ${errorText}`);
    }
    const tokenData = await response.json();
    let responseData = null;
    const oauthInfo = oauthConfig?.oauthInfo;
    if (
      oauthInfo &&
      tokenData.access_token &&
      (oauthInfo.issuer ||
        oauthInfo.userinfo_endpoint ||
        (oauthInfo.scopes_supported && oauthInfo.scopes_supported.includes("openid")))
    ) {
      try {
        let userinfo_endpoint = oauthInfo.userinfo_endpoint;
        if (!userinfo_endpoint && oauthInfo.issuer) {
          const openIDConfigURL = `${oauthInfo.issuer.replace(/\/$/, "")}/.well-known/openid-configuration`;
          try {
            const response = await this.fetchFn(openIDConfigURL);
            if (response.ok && response.status === 200) {
              userinfo_endpoint = (await response.json()).userinfo_endpoint;
            }
          } catch (error) {
            console.warn("Failed to fetch OpenID Connect config:", openIDConfigURL, error);
          }
        }
        if (userinfo_endpoint) {
          const response = await this.fetchFn(userinfo_endpoint, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${tokenData.access_token}`,
              Accept: "application/json",
            },
          });
          if (response.ok && response.status === 200) {
            responseData = await response.json();
          } else {
            console.warn("Failed to fetch user profile:", response.status, response.statusText);
          }
        }
      } catch (error) {
        console.warn("Error fetching OpenID user profile:", error);
      }
    }
    return {
      tokenData,
      openID: responseData,
    };
  };
  getRefreshToken = async ({
    refreshToken,
    oauthConfig,
  }: {
    refreshToken: () => void;
    oauthConfig: any;
  }) => {
    if (!oauthConfig.tokenEndpoint) throw Error("No token endpoint available for refresh");
    const refreshParams: any = {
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
      refreshParams.client_secret = oauthConfig.clientSecret;
    }
    const urlSearchParams = new URLSearchParams(refreshParams);
    const response = await this.fetchFn(oauthConfig.tokenEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: urlSearchParams.toString(),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new OAuthRefreshTokenError(`Token refresh failed: ${response.status} ${errorText}`);
    }
    return {
      refresh_token: refreshToken,
      ...(await response.json()),
    };
  };
}

export const pendingOAuthCalls = new Map<any, any>();
