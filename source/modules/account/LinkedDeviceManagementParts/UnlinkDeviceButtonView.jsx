import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import { useLicenseKey, u } from "../LinkedDeviceManagement.jsx";
import { AccountFormStyles_a, AccountFormStyles_T, AccountFormStyles_A } from "../../ui/AccountFormStyles.jsx";
import { Storage_T } from "../../Storage.jsx";
import { RuntimeEnvironment_x } from "../../state/RuntimeEnvironment.jsx";
import { useLingui, Trans } from "@lingui/react";
export function UnlinkDeviceButtonView() {
  let [e, a] = React.useState(false),
    [n, x] = React.useState(false),
    [m, h] = React.useState(false),
    [licenseKey, setLicenseKey] = useLicenseKey(""),
    {
      i18n
    } = useLingui(),
    g = async () => {
      try {
        x(true), h("");
        let e = RuntimeEnvironment_x(),
          t = await Storage_T().get("INSTANCE_ID");
        (await fetch(e + "/api/unlink-license", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            key: licenseKey,
            instanceID: t
          })
        })).ok, await Storage_T().del("INSTANCE_ID"), setLicenseKey(""), window.location.reload();
      } catch (error) {
        console.error(error), h(i18n._(u));
      }
      x(false);
    };
  return licenseKey ? <div className={"mt-4 text-center"}>
      {[<div>
          {<button data-element-id={"unlink-device-button"} onClick={() => a(true)} className={AccountFormStyles_a}>
              {<Trans id={"W2RH-r"} />}
            </button>}
        </div>, e ? <div className={"mt-2"}>
            {[<div className={"text-sm text-slate-600 dark:text-slate-400"}>
                {<Trans id={"qZyW8X"} />}
              </div>, m ? <div className={"mt-1.5 text-sm text-red-600 dark:text-red-400"} role={"alert"}>
                  {m}
                </div> : null, <div className={"mt-3 flex flex-col sm:flex-row sm:justify-center gap-2"}>
                {[<button data-element-id={"unlink-device-cancel-button"} type={"button"} className={AccountFormStyles_T} onClick={() => a(false)} disabled={n}>
                    {<Trans id={"dEgA5A"} />}
                  </button>, <button data-element-id={"unlink-device-confirm-button"} type={"button"} className={AccountFormStyles_A} onClick={g} disabled={n}>
                    {[n ? <LoadingSpinner className={"w-4 h-4"} /> : null, <Trans id={"ghhuly"} />]}
                  </button>]}
              </div>]}
          </div> : null]}
    </div> : null;
}
