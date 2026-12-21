import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import { useLicenseKey, LinguiReact, RuntimeEnvironmentApi, StorageApi, u, AccountFormStylesApi, LoadingSpinnerApi } from "../LinkedDeviceManagement.jsx";
export function UnlinkDeviceButtonView() {
  let [e, a] = (0, React.useState)(false),
    [n, x] = (0, React.useState)(false),
    [m, h] = (0, React.useState)(false),
    [licenseKey, setLicenseKey] = useLicenseKey(""),
    {
      i18n
    } = (0, LinguiReact.z)(),
    g = async () => {
      try {
        x(true), h("");
        let e = (0, RuntimeEnvironmentApi.x)(),
          t = await (0, StorageApi.T)().get("INSTANCE_ID");
        (await fetch(e + "/api/unlink-license", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            key: licenseKey,
            instanceID: t
          })
        })).ok, await (0, StorageApi.T)().del("INSTANCE_ID"), setLicenseKey(""), window.location.reload();
      } catch (error) {
        console.error(error), h(i18n._(u));
      }
      x(false);
    };
  return licenseKey ? <div className={"mt-4 text-center"}>
      {[<div>
          {<button data-element-id={"unlink-device-button"} onClick={() => a(true)} className={AccountFormStylesApi.a}>
              {<LinguiReact.O id={"W2RH-r"} />}
            </button>}
        </div>, e ? <div className={"mt-2"}>
            {[<div className={"text-sm text-slate-600 dark:text-slate-400"}>
                {<LinguiReact.O id={"qZyW8X"} />}
              </div>, m ? <div className={"mt-1.5 text-sm text-red-600 dark:text-red-400"} role={"alert"}>
                  {m}
                </div> : null, <div className={"mt-3 flex flex-col sm:flex-row sm:justify-center gap-2"}>
                {[<button data-element-id={"unlink-device-cancel-button"} type={"button"} className={AccountFormStylesApi.T} onClick={() => a(false)} disabled={n}>
                    {<LinguiReact.O id={"dEgA5A"} />}
                  </button>, <button data-element-id={"unlink-device-confirm-button"} type={"button"} className={AccountFormStylesApi.A} onClick={g} disabled={n}>
                    {[n ? <LoadingSpinner className={"w-4 h-4"} /> : null, <LinguiReact.O id={"ghhuly"} />]}
                  </button>]}
              </div>]}
          </div> : null]}
    </div> : null;
}
