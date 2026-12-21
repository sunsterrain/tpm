import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { j } from "../PluginOAuthAuthentication.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { PluginsOauthDisconnectButtonView } from "./PluginsOauthDisconnectButtonView.jsx";
export function PluginUUIDOnAuthenticatedView({ pluginUUID, onAuthenticated }) {
  let { i18n } = useLingui(),
    [loading, setLoading] = React.useState(true),
    [error, setError] = React.useState(null),
    [authenticated, setAuthenticated] = React.useState(false),
    p = async () => {
      setLoading(true);
      setError("");
      try {
        let t = await fetch(
          `/api/hosted-users/plugins/${pluginUUID}/oauth-connection`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            method: "GET",
          },
        );
        if (t.status >= 400) {
          let e = await t.json();
          setError(e.userMessage || i18n._(j));
          setLoading(false);
          return;
        }
        if (!t.ok) {
          setError(i18n._(j));
          setLoading(false);
          return;
        }
        let r = await t.json();
        setAuthenticated(r?.authenticated);
        r?.authenticated && onAuthenticated?.();
      } catch (e) {
        setError(i18n._(j));
        console.error(e);
      }
      setLoading(false);
    },
    x = async () => {
      setLoading(true);
      setError("");
      try {
        let t = await fetch(
          `/api/hosted-users/plugins/${pluginUUID}/oauth-connection`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            method: "DELETE",
          },
        );
        if (t.status >= 400) {
          let e = await t.json();
          setError(e.userMessage || i18n._(j));
          setLoading(false);
          return;
        }
        if (!t.ok) {
          setError(i18n._(j));
          setLoading(false);
          return;
        }
        let s = await t.json();
        setAuthenticated(s?.authenticated);
      } catch (e) {
        setError(i18n._(j));
        console.error(e);
      }
      setLoading(false);
    };
  MountEffectHook(() => {
    p();
  });
  return (
    <PluginsOauthDisconnectButtonView
      loading={loading}
      authenticated={authenticated}
      error={error}
      onAuthenticate={() => {
        let t = window.open(
            `/api/hosted-users/plugins/${pluginUUID}/redirect-authorize-oauth`,
            "plugin_oauth",
            `width=600,height=600,left=${window.screen.width / 2 - 300},top=${window.screen.height / 2 - 300}`,
          ),
          s = (e) => {
            if (
              e.origin === window.location.origin &&
              "plugin_oauth_success" === e.data
            ) {
              console.log("Plugin OAuth Success");
              p();
              window.removeEventListener("message", s);
              setTimeout(() => {
                t.close();
              }, 5e3);
            }
          };
        window.addEventListener("message", s);
      }}
      onDisconnect={x}
    />
  );
}
