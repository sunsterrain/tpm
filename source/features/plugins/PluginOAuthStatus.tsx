import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { tryAgainLaterMessage } from "../../shared/constants/errorMessages.ts";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { PluginOAuthConnectionNotice } from "./PluginOAuthConnectionNotice.tsx";

export function PluginOAuthStatus({
  pluginUUID,
  onAuthenticated,
}: {
  pluginUUID: string;
  onAuthenticated?: () => void;
}) {
  const { i18n } = useLingui();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const completeOAuth = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/hosted-users/plugins/${pluginUUID}/oauth-connection`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });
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
      const response = await fetch(`/api/hosted-users/plugins/${pluginUUID}/oauth-connection`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "DELETE",
      });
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
    <PluginOAuthConnectionNotice
      loading={loading}
      authenticated={authenticated}
      error={error}
      onAuthenticate={() => {
        const port = window.open(
          `/api/hosted-users/plugins/${pluginUUID}/redirect-authorize-oauth`,
          "plugin_oauth",
          `width=600,height=600,left=${window.screen.width / 2 - 300},top=${window.screen.height / 2 - 300}`,
        );
        const handleMessage = (parsedURL: MessageEvent<any>) => {
          if (
            parsedURL.origin === window.location.origin &&
            parsedURL.data === "plugin_oauth_success"
          ) {
            console.log("Plugin OAuth Success");
            completeOAuth();
            window.removeEventListener("message", handleMessage);
            setTimeout(() => {
              port!.close();
            }, 5000);
          }
        };
        window.addEventListener("message", handleMessage);
      }}
      onDisconnect={handleDisconnect}
    />
  );
}
