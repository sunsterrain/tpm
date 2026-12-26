import { tooltip } from "../../../../shared/ui/tooltip.js";
import { ConfirmationButton } from "../../../../shared/ui/ConfirmationButton.jsx";
import { usePluginOAuthTokens } from "../../../plugins/pluginPreferences.js";
import { tryAgainLaterMessage } from "../../../../shared/constants/errorMessages.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import { Text } from "../../../../shared/ui/Text.jsx";

export function PluginOauthDisconnectButton({ plugin }) {
  const { i18n, _ } = useLingui();
  const [isConnected, setIsConnected] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  const [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({});
  const handleConfirmed = async () => {
    if (plugin.isServerPlugin) {
      try {
        setIsDisconnecting(true);
        const response = await fetch(
          `/api/hosted-users/plugins/${plugin.uuid}/oauth-connection`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            method: "DELETE",
          },
        );
        if (!response.ok) {
          toast.error(i18n._(tryAgainLaterMessage));
          return;
        }
        const responseData = await response.json();
        setIsConnected(responseData?.authenticated);
      } catch (error) {
        toast.error(i18n._(tryAgainLaterMessage));
        console.error(error);
      } finally {
        setIsDisconnecting(false);
      }
    } else {
      setPluginOAuthTokens((previousPluginOAuthTokens) => {
        const result = {
          ...previousPluginOAuthTokens,
        };
        delete result[plugin.uuid];
        return result;
      });
      setIsConnected(false);
    }
  };
  useEffect(() => {
    (async () => {
      if (plugin?.authenticationType !== "AUTH_TYPE_OAUTH") {
        setIsConnected(false);
        return;
      }
      if (plugin.isServerPlugin) {
        setIsDisconnecting(true);
        try {
          const response = await fetch(
            `/api/hosted-users/plugins/${plugin.uuid}/oauth-connection`,
            {
              headers: {
                "Content-Type": "application/json",
              },
              method: "GET",
            },
          );
          if (!response.ok) return;
          const responseData = await response.json();
          setIsConnected(responseData?.authenticated);
        } catch (error) {
          console.error(error);
        } finally {
          setIsDisconnecting(false);
        }
      } else {
        const pluginOAuthToken = pluginOAuthTokens?.[plugin.uuid];
        if (!pluginOAuthToken) return;
        const { accessToken, expiresIn, createdAtUnixTime } = pluginOAuthToken;
        if (
          !accessToken ||
          Math.floor(Date.now() / 1000) > createdAtUnixTime + expiresIn
        )
          return;
        setIsConnected(true);
      }
    })();
  }, [pluginOAuthTokens, plugin]);
  if (isConnected) {
    return (
      <>
        (
        <ConfirmationButton
          data-element-id="plugin-oauth-disconnect-button"
          onConfirmed={handleConfirmed}
          tone="error"
          fadedWhenDisabled
          blockedWhenDisabled
          className="italic enabled:hover:underline"
          confirmText={() => (
            <Text
              {...tooltip(
                _({
                  id: "GdhD7H" /* Click again to confirm */,
                }),
              )}
              tone="error"
              underlineOnHover
            >
              <Trans id="Aqw8Kb" /* Sure? */ />
            </Text>
          )}
          disabled={isDisconnecting}
        >
          <Trans id="-K0AvT" /* Disconnect */ />
        </ConfirmationButton>
        )
      </>
    );
  }
  return null;
}
