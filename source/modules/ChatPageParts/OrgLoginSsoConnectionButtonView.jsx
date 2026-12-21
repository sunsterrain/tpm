import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { a_ } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function OrgLoginSsoConnectionButtonView({ hostConfig }) {
  let { _: t } = useLingui(),
    [s, a] = React.useState(false),
    [n, i] = React.useState(null),
    [r, l] = React.useState([]),
    [o, d] = React.useState(false);
  React.useEffect(() => {
    c();
  }, []);
  let c = async () => {
    a(true);
    i("");
    try {
      let e = await fetch("/api/hosted/public-sso-connections", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });
      if (e.status >= 400) {
        let t = await e.json();
        i(t.userMessage || a_);
        a(false);
        return;
      }
      if (!e.ok) {
        i(a_);
        a(false);
        return;
      }
      let t = await e.json();
      l(t.connections);
    } catch (error) {
      i(a_);
      console.error(error);
    }
    a(false);
  };
  return (
    <div>
      <div className="max-w-3xl mx-auto">
        {s ? (
          <div className=" flex items-center justify-center p-4">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="my-4 space-y-4">
            <div className="text-sm font-semibold">
              <Trans id="AYyOBa" />
            </div>
            {r?.length > 0 ? (
              <div className="max-w-md mx-auto space-y-4">
                {r.map((e) => (
                  <ThemedButton
                    data-element-id="org-login-sso-connection-button"
                    data-element-key={e.clientID}
                    as="a"
                    className="!h-11 w-full !text-sm"
                    theme="outline"
                    href={
                      "/api/hosted/sso-login?clientID=" +
                      e.clientID +
                      "&redirect_uri=" +
                      encodeURIComponent(window.location.pathname) +
                      (o ? "&relogin=true" : "")
                    }
                    onClick={(e) => {
                      e.target.innerText = t({
                        id: "Z3FXyt",
                      });
                    }}
                    key={e.clientID}
                  >
                    {e.name}
                  </ThemedButton>
                ))}
                <div className="my-2 flex items-center justify-center gap-1.5">
                  <LabeledCheckbox
                    data-element-id="org-login-force-relogin-checkbox"
                    checked={o}
                    onChange={(e) => d(e.target.checked)}
                    label={t({
                      id: "WsEnIq",
                    })}
                    labelClassName="text-sm"
                    containerClassName="cursor-pointer"
                  />
                  <button
                    data-element-id="org-login-force-relogin-help-button"
                    type="button"
                    aria-label={t({
                      id: "SIJ3KY",
                    })}
                    data-tooltip-id="global"
                    data-tooltip-content={t({
                      id: "Aq7VYs",
                    })}
                    data-tooltip-place="top"
                    className="shrink-0 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
                  >
                    <InfoCircleIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                <Trans id="ksNPZj" />
              </div>
            )}
          </div>
        )}
        {n ? <div className="text-red-500 text-center">{n}</div> : null}
      </div>
    </div>
  );
}
