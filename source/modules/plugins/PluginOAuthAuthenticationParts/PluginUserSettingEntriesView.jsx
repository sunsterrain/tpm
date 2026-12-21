import * as React from "react";
import {
  useOAuthStateStore,
  usePluginOAuthTokens,
  useUserPluginSettings,
} from "../PluginOAuthAuthentication.jsx";
import { getOAuthCallbackURL } from "../../ChatUtilities.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import {
  getPluginOAuthAccessToken,
  getOAuthAuthorizeURL,
  initiateOAuthAndWaitForCallback,
} from "../../ModelResponse.jsx";
import { PluginsOauthDisconnectButtonView } from "./PluginsOauthDisconnectButtonView.jsx";
export function PluginUserSettingEntriesView({
  plugin,
  userSettingEntries,
  onAuthenticated,
}) {
  let [authenticated, setAuthenticated] = React.useState(false),
    [oAuthStateStore, setOAuthStateStore] = useOAuthStateStore({}),
    [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({}),
    [userPluginSettings] = useUserPluginSettings({}),
    [loading, setLoading] = React.useState(true),
    ref = React.useRef(new Set()),
    callback = async () => {
      setLoading(true);
      let pluginOAuthToken = pluginOAuthTokens?.[plugin.uuid] || {},
        pluginOAuthAccessToken = await getPluginOAuthAccessToken({
          oauthConfig: plugin.oauthConfig,
          oauthCredentials: userPluginSettings?.[plugin.id] || {},
          pluginCredentials: pluginOAuthToken,
          onPluginOAuthTokenRefreshed: (value) => {
            setPluginOAuthTokens((previousPluginOAuthTokens) => ({
              ...previousPluginOAuthTokens,
              [plugin.uuid]: {
                ...previousPluginOAuthTokens[plugin.uuid],
                accessToken: value.access_token,
                expiresIn: value.expires_in,
                refreshTokenExpiresIn: value.refresh_token_expires_in,
                createdAtUnixTime: value.createdAtUnixTime,
              },
            }));
          },
        });
      setLoading(false);
      if (pluginOAuthAccessToken) {
        setAuthenticated(true);
        onAuthenticated?.();
      }
    },
    _ = async () => {
      setPluginOAuthTokens((previousPluginOAuthTokens) => {
        let result = {
          ...previousPluginOAuthTokens,
        };
        delete result[plugin.uuid];
        return result;
      });
      setAuthenticated(false);
    },
    callback2 = async ({ code, state, stateRecord }) => {
      if (!stateRecord) return void console.error("Invalid state record");
      if (ref.current.has(state)) return;
      ref.current.add(state);
      let userPluginSetting = userPluginSettings?.[plugin.id] || {},
        oauthConfig = plugin?.oauthConfig,
        value = {
          code,
          client_id: userPluginSetting?.PLUGIN_OAUTH_CLIENT_ID,
          client_secret: userPluginSetting?.PLUGIN_OAUTH_CLIENT_SECRET,
          redirect_uri: stateRecord.redirectURI,
          grant_type: "authorization_code",
        },
        value2 =
          "urlencoded" === oauthConfig.contentType
            ? new URLSearchParams(value)
            : "json" === oauthConfig.contentType
              ? JSON.stringify(value)
              : null;
      if (!value2) return void console.error("Invalid connection contentType");
      try {
        let response = await fetch(oauthConfig.tokenURL, {
          method: "POST",
          headers: {
            ...("json" === oauthConfig.contentType
              ? {
                  "Content-Type": "application/json",
                }
              : "urlencoded" === oauthConfig.contentType
                ? {
                    "Content-Type":
                      "application/x-www-form-urlencoded;charset=UTF-8",
                  }
                : {}),
            Accept: "application/json",
          },
          body: value2,
        });
        if (!response.ok) {
          try {
            let text = await response.text();
            console.error("request to tokenURL failed", text);
          } catch (error) {
            console.error("failed to get error response", error);
          }
          return;
        }
        let data = await response.json();
        if (!data.access_token)
          return void console.error("No access token in response");
        setPluginOAuthTokens((previousPluginOAuthTokens) => ({
          ...previousPluginOAuthTokens,
          [plugin.uuid]: {
            accessToken: data.access_token,
            refreshToken: data.refresh_token,
            expiresIn: data.expires_in,
            createdAtUnixTime: Math.round(Date.now() / 1e3),
            refreshTokenExpiresIn: data.refresh_token_expires_in,
          },
        }));
        setOAuthStateStore((previousOAuthStateStore) => {
          let result = {
            ...previousOAuthStateStore,
          };
          delete result[state];
          return result;
        });
        await callback();
      } catch (error) {
        console.error("Failed to exchange token", error);
      } finally {
        ref.current.delete(state);
      }
    };
  React.useEffect(() => {
    callback();
  }, [pluginOAuthTokens]);
  let handleAuthenticate = async () => {
    let uuidv4Result = uuidv4(),
      oAuthAuthorizeURL = getOAuthAuthorizeURL({
        redirectURI: getOAuthCallbackURL(),
        scope: plugin.oauthConfig.scopes,
        state: uuidv4Result,
        responseType: "code",
        clientID: userSettingEntries?.PLUGIN_OAUTH_CLIENT_ID,
        authorizationURL: plugin.oauthConfig.authorizationURL,
        prompt: plugin.oauthConfig.prompt || "login",
        accessType: plugin.oauthConfig.accessType || "offline",
      }),
      options = {
        pluginUUID: plugin.uuid,
        redirectURI: getOAuthCallbackURL(),
        scope: plugin.oauthConfig.scopes,
      };
    setOAuthStateStore((previousOAuthStateStore) => ({
      ...previousOAuthStateStore,
      [uuidv4Result]: options,
    }));
    try {
      let initiateOAuthAndWaitForCallbackResult =
        await initiateOAuthAndWaitForCallback(oAuthAuthorizeURL);
      if (initiateOAuthAndWaitForCallbackResult.error) {
        console.error(
          "OAuth error:",
          initiateOAuthAndWaitForCallbackResult.error,
        );
        setOAuthStateStore((previousOAuthStateStore) => {
          let result = {
            ...previousOAuthStateStore,
          };
          delete result[uuidv4Result];
          return result;
        });
        return;
      }
      await callback2({
        code: initiateOAuthAndWaitForCallbackResult.code,
        state: initiateOAuthAndWaitForCallbackResult.state,
        stateRecord: options,
      });
    } catch (error) {
      console.error("OAuth flow failed:", error);
      setOAuthStateStore((previousOAuthStateStore) => {
        let result = {
          ...previousOAuthStateStore,
        };
        delete result[uuidv4Result];
        return result;
      });
    }
  };
  return (
    <PluginsOauthDisconnectButtonView
      loading={loading}
      authenticated={authenticated}
      onAuthenticate={handleAuthenticate}
      onDisconnect={_}
    />
  );
}
