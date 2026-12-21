import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { usePluginOAuthTokens, messageLkE00_ } from "../MessageContent.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Text } from "../components/ui/Text.jsx";
export function PluginOauthDisconnectButtonView({ plugin }) {
  let { i18n, _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [isDisabled, setIsDisabled] = React.useState(false),
    [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({}),
    handleConfirmed = async () => {
      if (plugin.isServerPlugin)
        try {
          setIsDisabled(true);
          let response = await fetch(
            `/api/hosted-users/plugins/${plugin.uuid}/oauth-connection`,
            {
              headers: {
                "Content-Type": "application/json",
              },
              method: "DELETE",
            },
          );
          if (!response.ok) return void toast.error(i18n._(messageLkE00_));
          let data = await response.json();
          setFlag(data?.authenticated);
        } catch (error) {
          toast.error(i18n._(messageLkE00_));
          console.error(error);
        } finally {
          setIsDisabled(false);
        }
      else {
        setPluginOAuthTokens((previousPluginOAuthTokens) => {
          let result = {
            ...previousPluginOAuthTokens,
          };
          delete result[plugin.uuid];
          return result;
        });
        setFlag(false);
      }
    };
  return (React.useEffect(() => {
    (async () => {
      if (plugin?.authenticationType !== "AUTH_TYPE_OAUTH")
        return void setFlag(false);
      if (plugin.isServerPlugin) {
        setIsDisabled(true);
        try {
          let response = await fetch(
            `/api/hosted-users/plugins/${plugin.uuid}/oauth-connection`,
            {
              headers: {
                "Content-Type": "application/json",
              },
              method: "GET",
            },
          );
          if (!response.ok) return;
          let data = await response.json();
          setFlag(data?.authenticated);
        } catch (error) {
          console.error(error);
        } finally {
          setIsDisabled(false);
        }
      } else {
        let pluginOAuthToken = pluginOAuthTokens?.[plugin.uuid];
        if (!pluginOAuthToken) return;
        let { accessToken, expiresIn, createdAtUnixTime } = pluginOAuthToken;
        if (
          !accessToken ||
          Math.floor(Date.now() / 1e3) > createdAtUnixTime + expiresIn
        )
          return;
        setFlag(true);
      }
    })();
  }, [pluginOAuthTokens, plugin]),
  flag) ? (
    <ReactJsxRuntime.Fragment>
      (
      <ConfirmationButton
        data-element-id="plugin-oauth-disconnect-button"
        onConfirmed={handleConfirmed}
        className="text-red-500 italic enabled:hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
        confirmText={() => (
          <Text
            as="span"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "GdhD7H",
            })}
            tone="error"
            className="hover:underline"
          >
            <Trans id="Aqw8Kb" />
          </Text>
        )}
        disabled={isDisabled}
      >
        <Trans id="-K0AvT" />
      </ConfirmationButton>
      )
    </ReactJsxRuntime.Fragment>
  ) : null;
}
