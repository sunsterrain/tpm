import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { genericErrorMessage } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { OrgLoginForceReloginHelpButton } from "../components/buttons/OrgLoginForceReloginHelpButton.jsx";
export function OrgLoginSsoConnectionButtonView({ hostConfig }) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [items, setItems] = React.useState([]),
    [isChecked, setIsChecked] = React.useState(false);
  React.useEffect(() => {
    callback();
  }, []);
  let callback = async () => {
    setFlag(true);
    setState("");
    try {
      let response = await fetch("/api/hosted/public-sso-connections", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });
      if (response.status >= 400) {
        let data = await response.json();
        setState(data.userMessage || genericErrorMessage);
        setFlag(false);
        return;
      }
      if (!response.ok) {
        setState(genericErrorMessage);
        setFlag(false);
        return;
      }
      let data2 = await response.json();
      setItems(data2.connections);
    } catch (error) {
      setState(genericErrorMessage);
      console.error(error);
    }
    setFlag(false);
  };
  return (
    <div>
      <div className="max-w-3xl mx-auto">
        {flag ? (
          <div className=" flex items-center justify-center p-4">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="my-4 space-y-4">
            <div className="text-sm font-semibold">
              <Trans id="AYyOBa" />
            </div>
            {items?.length > 0 ? (
              <div className="max-w-md mx-auto space-y-4">
                {items.map((item) => (
                  <ThemedButton
                    data-element-id="org-login-sso-connection-button"
                    data-element-key={item.clientID}
                    as="a"
                    className="!h-11 w-full !text-sm"
                    theme="outline"
                    href={
                      "/api/hosted/sso-login?clientID=" +
                      item.clientID +
                      "&redirect_uri=" +
                      encodeURIComponent(window.location.pathname) +
                      (isChecked ? "&relogin=true" : "")
                    }
                    onClick={(event) => {
                      event.target.innerText = _({
                        id: "Z3FXyt",
                      });
                    }}
                    key={item.clientID}
                  >
                    {item.name}
                  </ThemedButton>
                ))}
                <div className="my-2 flex items-center justify-center gap-1.5">
                  <LabeledCheckbox
                    data-element-id="org-login-force-relogin-checkbox"
                    checked={isChecked}
                    onChange={(event) => setIsChecked(event.target.checked)}
                    label={_({
                      id: "WsEnIq",
                    })}
                    labelClassName="text-sm"
                    containerClassName="cursor-pointer"
                  />
                  <OrgLoginForceReloginHelpButton
                    type="button"
                    aria-label={_({
                      id: "SIJ3KY",
                    })}
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "Aq7VYs",
                    })}
                    data-tooltip-place="top"
                  >
                    <InfoCircleIcon className="h-4 w-4" />
                  </OrgLoginForceReloginHelpButton>
                </div>
              </div>
            ) : (
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                <Trans id="ksNPZj" />
              </div>
            )}
          </div>
        )}
        {state ? <div className="text-red-500 text-center">{state}</div> : null}
      </div>
    </div>
  );
}
