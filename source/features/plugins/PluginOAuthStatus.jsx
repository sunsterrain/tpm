import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { tryAgainLaterMessage } from "../../shared/constants/errorMessages.js";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { PluginsOauthDisconnectButton } from "./PluginsOauthDisconnectButton.jsx";

export function PluginOAuthStatus({ pluginUUID, onAuthenticated }) {
  const { i18n } = useLingui();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);
  const completeOAuth = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/hosted-users/plugins/${pluginUUID}/oauth-connection`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "GET",
        },
      );
      if (response.status >= 400) {
        const responseData = await response.json();
        setError(responseData.userMessage || i18n._(tryAgainLaterMessage));
        setLoading(false);
        return;
      }
      if (!response.ok) {
        setError(i18n._(tryAgainLaterMessage));
        setLoading(false);
        return;
      }
      const responseData = await response.json();
      setAuthenticated(responseData?.authenticated);
      if (responseData?.authenticated) {
        onAuthenticated?.();
      }
    } catch (error) {
      setError(i18n._(tryAgainLaterMessage));
      console.error(error);
    }
    setLoading(false);
  };
  const handleDisconnect = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/hosted-users/plugins/${pluginUUID}/oauth-connection`,
        {
          headers: {
            "Content-Type": "application/json",
          },
          method: "DELETE",
        },
      );
      if (response.status >= 400) {
        const responseData = await response.json();
        setError(responseData.userMessage || i18n._(tryAgainLaterMessage));
        setLoading(false);
        return;
      }
      if (!response.ok) {
        setError(i18n._(tryAgainLaterMessage));
        setLoading(false);
        return;
      }
      const responseData = await response.json();
      setAuthenticated(responseData?.authenticated);
    } catch (error) {
      setError(i18n._(tryAgainLaterMessage));
      console.error(error);
    }
    setLoading(false);
  };
  useMountEffect(() => {
    completeOAuth();
  });
  return (
    <PluginsOauthDisconnectButton
      loading={loading}
      authenticated={authenticated}
      error={error}
      onAuthenticate={() => {
        const port = window.open(
          `/api/hosted-users/plugins/${pluginUUID}/redirect-authorize-oauth`,
          "plugin_oauth",
          `width=600,height=600,left=${window.screen.width / 2 - 300},top=${window.screen.height / 2 - 300}`,
        );
        const handleMessage = (uRL) => {
          if (
            uRL.origin === window.location.origin &&
            uRL.data === "plugin_oauth_success"
          ) {
            console.log("Plugin OAuth Success");
            completeOAuth();
            window.removeEventListener("message", handleMessage);
            setTimeout(() => {
              port.close();
            }, 5e3);
          }
        };
        window.addEventListener("message", handleMessage);
      }}
      onDisconnect={handleDisconnect}
    />
  );
}
