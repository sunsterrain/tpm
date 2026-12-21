import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { usePluginOAuthTokens, ez } from "../MessageContent.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function PluginOauthDisconnectButtonView({ plugin }) {
  let { i18n, _: a } = useLingui(),
    [i, l] = React.useState(false),
    [r, o] = React.useState(false),
    [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({}),
    u = async () => {
      if (plugin.isServerPlugin)
        try {
          o(true);
          let t = await fetch(
            `/api/hosted-users/plugins/${plugin.uuid}/oauth-connection`,
            {
              headers: {
                "Content-Type": "application/json",
              },
              method: "DELETE",
            },
          );
          if (!t.ok) return void toast.error(i18n._(ez));
          let n = await t.json();
          l(n?.authenticated);
        } catch (error) {
          toast.error(i18n._(ez));
          console.error(error);
        } finally {
          o(false);
        }
      else {
        setPluginOAuthTokens((t) => {
          let n = {
            ...t,
          };
          delete n[plugin.uuid];
          return n;
        });
        l(false);
      }
    };
  return (React.useEffect(() => {
    (async () => {
      if (plugin?.authenticationType !== "AUTH_TYPE_OAUTH")
        return void l(false);
      if (plugin.isServerPlugin) {
        o(true);
        try {
          let t = await fetch(
            `/api/hosted-users/plugins/${plugin.uuid}/oauth-connection`,
            {
              headers: {
                "Content-Type": "application/json",
              },
              method: "GET",
            },
          );
          if (!t.ok) return;
          let n = await t.json();
          l(n?.authenticated);
        } catch (error) {
          console.error(error);
        } finally {
          o(false);
        }
      } else {
        let t = pluginOAuthTokens?.[plugin.uuid];
        if (!t) return;
        let { accessToken, expiresIn, createdAtUnixTime } = t;
        if (
          !accessToken ||
          Math.floor(Date.now() / 1e3) > createdAtUnixTime + expiresIn
        )
          return;
        l(true);
      }
    })();
  }, [pluginOAuthTokens, plugin]),
  i) ? (
    <ReactJsxRuntime.Fragment>
      (
      <ConfirmationButton
        data-element-id="plugin-oauth-disconnect-button"
        onConfirmed={u}
        className="text-red-500 italic enabled:hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
        confirmText={() => (
          <span
            data-tooltip-id="global"
            data-tooltip-content={a({
              id: "GdhD7H",
            })}
            className="text-red-500 hover:underline"
          >
            <Trans id="Aqw8Kb" />
          </span>
        )}
        disabled={r}
      >
        <Trans id="-K0AvT" />
      </ConfirmationButton>
      )
    </ReactJsxRuntime.Fragment>
  ) : null;
}
