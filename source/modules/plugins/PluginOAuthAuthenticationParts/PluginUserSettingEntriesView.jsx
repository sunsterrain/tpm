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
    w = React.useRef(new Set()),
    k = async () => {
      setLoading(true);
      let t = pluginOAuthTokens?.[plugin.uuid] || {},
        s = await getPluginOAuthAccessToken({
          oauthConfig: plugin.oauthConfig,
          oauthCredentials: userPluginSettings?.[plugin.id] || {},
          pluginCredentials: t,
          onPluginOAuthTokenRefreshed: (t) => {
            setPluginOAuthTokens((s) => ({
              ...s,
              [plugin.uuid]: {
                ...s[plugin.uuid],
                accessToken: t.access_token,
                expiresIn: t.expires_in,
                refreshTokenExpiresIn: t.refresh_token_expires_in,
                createdAtUnixTime: t.createdAtUnixTime,
              },
            }));
          },
        });
      setLoading(false);
      if (s) {
        setAuthenticated(true);
        onAuthenticated?.();
      }
    },
    _ = async () => {
      setPluginOAuthTokens((t) => {
        let s = {
          ...t,
        };
        delete s[plugin.uuid];
        return s;
      });
      setAuthenticated(false);
    },
    N = async ({ code, state, stateRecord }) => {
      if (!stateRecord) return void console.error("Invalid state record");
      if (w.current.has(state)) return;
      w.current.add(state);
      let r = userPluginSettings?.[plugin.id] || {},
        n = plugin?.oauthConfig,
        i = {
          code,
          client_id: r?.PLUGIN_OAUTH_CLIENT_ID,
          client_secret: r?.PLUGIN_OAUTH_CLIENT_SECRET,
          redirect_uri: stateRecord.redirectURI,
          grant_type: "authorization_code",
        },
        l =
          "urlencoded" === n.contentType
            ? new URLSearchParams(i)
            : "json" === n.contentType
              ? JSON.stringify(i)
              : null;
      if (!l) return void console.error("Invalid connection contentType");
      try {
        let t = await fetch(n.tokenURL, {
          method: "POST",
          headers: {
            ...("json" === n.contentType
              ? {
                  "Content-Type": "application/json",
                }
              : "urlencoded" === n.contentType
                ? {
                    "Content-Type":
                      "application/x-www-form-urlencoded;charset=UTF-8",
                  }
                : {}),
            Accept: "application/json",
          },
          body: l,
        });
        if (!t.ok) {
          try {
            let e = await t.text();
            console.error("request to tokenURL failed", e);
          } catch (error) {
            console.error("failed to get error response", error);
          }
          return;
        }
        let a = await t.json();
        if (!a.access_token)
          return void console.error("No access token in response");
        setPluginOAuthTokens((t) => ({
          ...t,
          [plugin.uuid]: {
            accessToken: a.access_token,
            refreshToken: a.refresh_token,
            expiresIn: a.expires_in,
            createdAtUnixTime: Math.round(Date.now() / 1e3),
            refreshTokenExpiresIn: a.refresh_token_expires_in,
          },
        }));
        setOAuthStateStore((e) => {
          let t = {
            ...e,
          };
          delete t[state];
          return t;
        });
        await k();
      } catch (error) {
        console.error("Failed to exchange token", error);
      } finally {
        w.current.delete(state);
      }
    };
  React.useEffect(() => {
    k();
  }, [pluginOAuthTokens]);
  let S = async () => {
    let t = uuidv4(),
      r = getOAuthAuthorizeURL({
        redirectURI: getOAuthCallbackURL(),
        scope: plugin.oauthConfig.scopes,
        state: t,
        responseType: "code",
        clientID: userSettingEntries?.PLUGIN_OAUTH_CLIENT_ID,
        authorizationURL: plugin.oauthConfig.authorizationURL,
        prompt: plugin.oauthConfig.prompt || "login",
        accessType: plugin.oauthConfig.accessType || "offline",
      }),
      n = {
        pluginUUID: plugin.uuid,
        redirectURI: getOAuthCallbackURL(),
        scope: plugin.oauthConfig.scopes,
      };
    setOAuthStateStore((e) => ({
      ...e,
      [t]: n,
    }));
    try {
      let e = await initiateOAuthAndWaitForCallback(r);
      if (e.error) {
        console.error("OAuth error:", e.error);
        setOAuthStateStore((e) => {
          let s = {
            ...e,
          };
          delete s[t];
          return s;
        });
        return;
      }
      await N({
        code: e.code,
        state: e.state,
        stateRecord: n,
      });
    } catch (error) {
      console.error("OAuth flow failed:", error);
      setOAuthStateStore((e) => {
        let s = {
          ...e,
        };
        delete s[t];
        return s;
      });
    }
  };
  return (
    <PluginsOauthDisconnectButtonView
      loading={loading}
      authenticated={authenticated}
      onAuthenticate={S}
      onDisconnect={_}
    />
  );
}
