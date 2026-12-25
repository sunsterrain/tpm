import { useEffect, useRef, useState } from "react";
import {
  useOAuthStateStore,
  usePluginOAuthTokens,
  useUserPluginSettings,
} from "./pluginPreferences.js";
import { getOAuthCallbackURL } from "./pluginConnections.js";
import { v4 as uuidv4 } from "uuid";
import { getPluginOAuthAccessToken } from "../chat/generation/getPluginOAuthAccessToken.js";
import { handleRemoveItem } from "../chat/generation/handleRemoveItem.js";
import { getOAuthAuthorizeURL } from "../chat/generation/ModelResponse.js";
import { PluginsOauthDisconnectButton } from "./PluginsOauthDisconnectButton.jsx";

export function PluginUserSettingEntriesView({
  plugin,
  userSettingEntries,
  onAuthenticated,
}) {
  const [authenticated, setAuthenticated] = useState(false);
  const [oAuthStateStore, setOAuthStateStore] = useOAuthStateStore({});
  const [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({});
  const [userPluginSettings] = useUserPluginSettings({});
  const [loading, setLoading] = useState(true);
  const ref = useRef(new Set());
  const refreshConnectionStatus = async () => {
    setLoading(true);
    const pluginOAuthToken = pluginOAuthTokens?.[plugin.uuid] || {};
    const pluginOAuthAccessToken = await getPluginOAuthAccessToken({
      oauthConfig: plugin.oauthConfig,
      oauthCredentials: userPluginSettings?.[plugin.id] || {},
      pluginCredentials: pluginOAuthToken,
      onPluginOAuthTokenRefreshed: (refreshedTokenPayload) => {
        setPluginOAuthTokens((previousPluginOAuthTokens) => ({
          ...previousPluginOAuthTokens,
          [plugin.uuid]: {
            ...previousPluginOAuthTokens[plugin.uuid],
            accessToken: refreshedTokenPayload.access_token,
            expiresIn: refreshedTokenPayload.expires_in,
            refreshTokenExpiresIn:
              refreshedTokenPayload.refresh_token_expires_in,
            createdAtUnixTime: refreshedTokenPayload.createdAtUnixTime,
          },
        }));
      },
    });
    setLoading(false);
    if (pluginOAuthAccessToken) {
      setAuthenticated(true);
      onAuthenticated?.();
    }
  };
  const _ = async () => {
    setPluginOAuthTokens((previousPluginOAuthTokens) => {
      const result = {
        ...previousPluginOAuthTokens,
      };
      delete result[plugin.uuid];
      return result;
    });
    setAuthenticated(false);
  };
  const exchangeAuthorizationCode = async ({ code, state, stateRecord }) => {
    if (!stateRecord) {
      console.error("Invalid state record");
      return;
    }
    if (ref.current.has(state)) return;
    ref.current.add(state);
    const userPluginSetting = userPluginSettings?.[plugin.id] || {};
    const oauthConfig = plugin?.oauthConfig;
    const tokenRequestBody = {
      code,
      client_id: userPluginSetting?.PLUGIN_OAUTH_CLIENT_ID,
      client_secret: userPluginSetting?.PLUGIN_OAUTH_CLIENT_SECRET,
      redirect_uri: stateRecord.redirectURI,
      grant_type: "authorization_code",
    };
    const searchParams =
      oauthConfig.contentType === "urlencoded"
        ? new URLSearchParams(tokenRequestBody)
        : oauthConfig.contentType === "json"
          ? JSON.stringify(tokenRequestBody)
          : null;
    if (!searchParams) {
      console.error("Invalid connection contentType");
      return;
    }
    try {
      const response = await fetch(oauthConfig.tokenURL, {
        method: "POST",
        headers: {
          ...(oauthConfig.contentType === "json"
            ? {
                "Content-Type": "application/json",
              }
            : oauthConfig.contentType === "urlencoded"
              ? {
                  "Content-Type":
                    "application/x-www-form-urlencoded;charset=UTF-8",
                }
              : {}),
          Accept: "application/json",
        },
        body: searchParams,
      });
      if (!response.ok) {
        try {
          const text = await response.text();
          console.error("request to tokenURL failed", text);
        } catch (error) {
          console.error("failed to get error response", error);
        }
        return;
      }
      const json = await response.json();
      if (!json.access_token) {
        console.error("No access token in response");
        return;
      }
      setPluginOAuthTokens((previousPluginOAuthTokens) => ({
        ...previousPluginOAuthTokens,
        [plugin.uuid]: {
          accessToken: json.access_token,
          refreshToken: json.refresh_token,
          expiresIn: json.expires_in,
          createdAtUnixTime: Math.round(Date.now() / 1e3),
          refreshTokenExpiresIn: json.refresh_token_expires_in,
        },
      }));
      setOAuthStateStore((previousOAuthStateStore) => {
        const result = {
          ...previousOAuthStateStore,
        };
        delete result[state];
        return result;
      });
      await refreshConnectionStatus();
    } catch (error) {
      console.error("Failed to exchange token", error);
    } finally {
      ref.current.delete(state);
    }
  };
  useEffect(() => {
    refreshConnectionStatus();
  }, [pluginOAuthTokens]);
  const handleAuthenticate = async () => {
    const uuidv4Result = uuidv4();
    const oAuthAuthorizeURL = getOAuthAuthorizeURL({
      redirectURI: getOAuthCallbackURL(),
      scope: plugin.oauthConfig.scopes,
      state: uuidv4Result,
      responseType: "code",
      clientID: userSettingEntries?.PLUGIN_OAUTH_CLIENT_ID,
      authorizationURL: plugin.oauthConfig.authorizationURL,
      prompt: plugin.oauthConfig.prompt || "login",
      accessType: plugin.oauthConfig.accessType || "offline",
    });
    const stateRecord = {
      pluginUUID: plugin.uuid,
      redirectURI: getOAuthCallbackURL(),
      scope: plugin.oauthConfig.scopes,
    };
    setOAuthStateStore((previousOAuthStateStore) => ({
      ...previousOAuthStateStore,
      [uuidv4Result]: stateRecord,
    }));
    try {
      const initiateOAuthAndWaitForCallbackResult =
        await handleRemoveItem(oAuthAuthorizeURL);
      if (initiateOAuthAndWaitForCallbackResult.error) {
        console.error(
          "OAuth error:",
          initiateOAuthAndWaitForCallbackResult.error,
        );
        setOAuthStateStore((previousOAuthStateStore) => {
          const result = {
            ...previousOAuthStateStore,
          };
          delete result[uuidv4Result];
          return result;
        });
        return;
      }
      await exchangeAuthorizationCode({
        code: initiateOAuthAndWaitForCallbackResult.code,
        state: initiateOAuthAndWaitForCallbackResult.state,
        stateRecord,
      });
    } catch (error) {
      console.error("OAuth flow failed:", error);
      setOAuthStateStore((previousOAuthStateStore) => {
        const result = {
          ...previousOAuthStateStore,
        };
        delete result[uuidv4Result];
        return result;
      });
    }
  };
  return (
    <PluginsOauthDisconnectButton
      loading={loading}
      authenticated={authenticated}
      onAuthenticate={handleAuthenticate}
      onDisconnect={_}
    />
  );
}
