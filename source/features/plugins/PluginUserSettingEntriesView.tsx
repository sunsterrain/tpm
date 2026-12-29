import { useEffect, useRef, useState } from "react";
import {
  useOAuthStateStore,
  usePluginOAuthTokens,
  useUserPluginSettings,
} from "./pluginPreferences.ts";
import { getOAuthCallbackURL } from "./pluginConnections.ts";
import { v4 as uuidv4 } from "uuid";
import { getPluginOAuthAccessToken } from "../chat/generation/getPluginOAuthAccessToken.ts";
import { authorizeInPopup } from "../chat/generation/authorizeInPopup.ts";
import { getOAuthAuthorizeURL } from "../chat/generation/ModelResponse.ts";
import { PluginOAuthConnectionNotice } from "./PluginOAuthConnectionNotice.tsx";
import type { Plugin } from "../../shared/types";

interface PluginUserSettingEntriesViewProps {
  plugin: Plugin;
  userSettingEntries: any;
  onAuthenticated?: () => void;
}

interface ExchangeAuthorizationCodeInput {
  code: any;
  state: any;
  stateRecord: { pluginUUID: string; redirectURI: string; scope: string };
}

export function PluginUserSettingEntriesView({
  plugin,
  userSettingEntries,
  onAuthenticated,
}: PluginUserSettingEntriesViewProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [oAuthStateStore, setOAuthStateStore] = useOAuthStateStore({});
  const [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({});
  const [userPluginSettings] = useUserPluginSettings({});
  const [loading, setLoading] = useState(true);
  const handledStatesRef = useRef<any>(new Set());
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
            refreshTokenExpiresIn: refreshedTokenPayload.refresh_token_expires_in,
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
  const disconnectPlugin = async () => {
    setPluginOAuthTokens((previousPluginOAuthTokens) => {
      const result = {
        ...previousPluginOAuthTokens,
      };
      delete result[plugin.uuid];
      return result;
    });
    setAuthenticated(false);
  };
  const exchangeAuthorizationCode = async ({
    code,
    state,
    stateRecord,
  }: ExchangeAuthorizationCodeInput) => {
    if (!stateRecord) {
      console.error("Invalid state record");
      return;
    }
    if (handledStatesRef.current.has(state)) return;
    handledStatesRef.current.add(state);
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
      oauthConfig!.contentType === "urlencoded"
        ? new URLSearchParams(tokenRequestBody)
        : oauthConfig!.contentType === "json"
          ? JSON.stringify(tokenRequestBody)
          : null;
    if (!searchParams) {
      console.error("Invalid connection contentType");
      return;
    }
    try {
      const response = await fetch(oauthConfig!.tokenURL, {
        method: "POST",
        headers: {
          ...(oauthConfig!.contentType === "json"
            ? {
                "Content-Type": "application/json",
              }
            : oauthConfig!.contentType === "urlencoded"
              ? {
                  "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
                }
              : {}),
          Accept: "application/json",
        },
        body: searchParams,
      });
      if (!response.ok) {
        try {
          const errorText = await response.text();
          console.error("request to tokenURL failed", errorText);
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
          createdAtUnixTime: Math.round(Date.now() / 1000),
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
      handledStatesRef.current.delete(state);
    }
  };
  useEffect(() => {
    refreshConnectionStatus();
  }, [pluginOAuthTokens]);
  const handleAuthenticate = async () => {
    const oauthState = uuidv4();
    const oAuthAuthorizeURL = getOAuthAuthorizeURL({
      redirectURI: getOAuthCallbackURL(),
      scope: plugin.oauthConfig!.scopes,
      state: oauthState,
      responseType: "code",
      clientID: userSettingEntries?.PLUGIN_OAUTH_CLIENT_ID,
      authorizationURL: plugin.oauthConfig!.authorizationURL,
      prompt: plugin.oauthConfig!.prompt || "login",
      accessType: plugin.oauthConfig!.accessType || "offline",
    });
    const stateRecord = {
      pluginUUID: plugin.uuid,
      redirectURI: getOAuthCallbackURL(),
      scope: plugin.oauthConfig!.scopes,
    };
    setOAuthStateStore((previousOAuthStateStore) => ({
      ...previousOAuthStateStore,
      [oauthState]: stateRecord,
    }));
    try {
      const authorizationResult = await authorizeInPopup(oAuthAuthorizeURL);
      if (authorizationResult.error) {
        console.error("OAuth error:", authorizationResult.error);
        setOAuthStateStore((previousOAuthStateStore) => {
          const result = {
            ...previousOAuthStateStore,
          };
          delete result[oauthState];
          return result;
        });
        return;
      }
      await exchangeAuthorizationCode({
        code: authorizationResult.code,
        state: authorizationResult.state,
        stateRecord,
      });
    } catch (error) {
      console.error("OAuth flow failed:", error);
      setOAuthStateStore((previousOAuthStateStore) => {
        const result = {
          ...previousOAuthStateStore,
        };
        delete result[oauthState];
        return result;
      });
    }
  };
  return (
    <PluginOAuthConnectionNotice
      loading={loading}
      authenticated={authenticated}
      onAuthenticate={handleAuthenticate}
      onDisconnect={disconnectPlugin}
    />
  );
}
