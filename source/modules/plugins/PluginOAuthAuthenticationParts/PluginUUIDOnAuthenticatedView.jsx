import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { messageLkE00_ } from "../PluginOAuthAuthentication.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { PluginsOauthDisconnectButtonView } from "./PluginsOauthDisconnectButtonView.jsx";
export function PluginUUIDOnAuthenticatedView({ pluginUUID, onAuthenticated }) {
  let { i18n } = useLingui(),
    [loading, setLoading] = React.useState(true),
    [error, setError] = React.useState(null),
    [authenticated, setAuthenticated] = React.useState(false),
    callback = async () => {
      setLoading(true);
      setError("");
      try {
        let response = await fetch(
          `/api/hosted-users/plugins/${pluginUUID}/oauth-connection`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            method: "GET",
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          setError(data.userMessage || i18n._(messageLkE00_));
          setLoading(false);
          return;
        }
        if (!response.ok) {
          setError(i18n._(messageLkE00_));
          setLoading(false);
          return;
        }
        let data2 = await response.json();
        setAuthenticated(data2?.authenticated);
        data2?.authenticated && onAuthenticated?.();
      } catch (error2) {
        setError(i18n._(messageLkE00_));
        console.error(error2);
      }
      setLoading(false);
    },
    handleDisconnect = async () => {
      setLoading(true);
      setError("");
      try {
        let response = await fetch(
          `/api/hosted-users/plugins/${pluginUUID}/oauth-connection`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            method: "DELETE",
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          setError(data.userMessage || i18n._(messageLkE00_));
          setLoading(false);
          return;
        }
        if (!response.ok) {
          setError(i18n._(messageLkE00_));
          setLoading(false);
          return;
        }
        let data2 = await response.json();
        setAuthenticated(data2?.authenticated);
      } catch (error2) {
        setError(i18n._(messageLkE00_));
        console.error(error2);
      }
      setLoading(false);
    };
  MountEffectHook(() => {
    callback();
  });
  return (
    <PluginsOauthDisconnectButtonView
      loading={loading}
      authenticated={authenticated}
      error={error}
      onAuthenticate={() => {
        let value = window.open(
            `/api/hosted-users/plugins/${pluginUUID}/redirect-authorize-oauth`,
            "plugin_oauth",
            `width=600,height=600,left=${window.screen.width / 2 - 300},top=${window.screen.height / 2 - 300}`,
          ),
          handleMessage = (value2) => {
            if (
              value2.origin === window.location.origin &&
              value2.data === "plugin_oauth_success"
            ) {
              console.log("Plugin OAuth Success");
              callback();
              window.removeEventListener("message", handleMessage);
              setTimeout(() => {
                value.close();
              }, 5e3);
            }
          };
        window.addEventListener("message", handleMessage);
      }}
      onDisconnect={handleDisconnect}
    />
  );
}
