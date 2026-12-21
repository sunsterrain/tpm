import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import { useLicenseKey, messageFWsBTs } from "../LinkedDeviceManagement.jsx";
import {
  DANGER_LINK_CLASS,
  NEUTRAL_BUTTON_CLASS,
  DANGER_BUTTON_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { getAppStorage } from "../../Storage.jsx";
import { getIndividualAppBaseUrl } from "../../state/RuntimeEnvironment.jsx";
import { useLingui, Trans } from "@lingui/react";
export function UnlinkDeviceButtonView() {
  let [flag, setFlag] = React.useState(false),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [licenseKey, setLicenseKey] = useLicenseKey(""),
    { i18n } = useLingui(),
    handleClick = async () => {
      try {
        setIsDisabled(true);
        setFlag2("");
        let individualAppBaseUrl = getIndividualAppBaseUrl(),
          value = await getAppStorage().get("INSTANCE_ID");
        (
          await fetch(individualAppBaseUrl + "/api/unlink-license", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              key: licenseKey,
              instanceID: value,
            }),
          })
        ).ok;
        await getAppStorage().del("INSTANCE_ID");
        setLicenseKey("");
        window.location.reload();
      } catch (error) {
        console.error(error);
        setFlag2(i18n._(messageFWsBTs));
      }
      setIsDisabled(false);
    };
  return licenseKey ? (
    <div className="mt-4 text-center">
      <div>
        <button
          data-element-id="unlink-device-button"
          onClick={() => setFlag(true)}
          className={DANGER_LINK_CLASS}
        >
          <Trans id="W2RH-r" />
        </button>
      </div>
      {flag ? (
        <div className="mt-2">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            <Trans id="qZyW8X" />
          </div>
          {flag2 ? (
            <div
              className="mt-1.5 text-sm text-red-600 dark:text-red-400"
              role="alert"
            >
              {flag2}
            </div>
          ) : null}
          <div className="mt-3 flex flex-col sm:flex-row sm:justify-center gap-2">
            <button
              data-element-id="unlink-device-cancel-button"
              type="button"
              className={NEUTRAL_BUTTON_CLASS}
              onClick={() => setFlag(false)}
              disabled={isDisabled}
            >
              <Trans id="dEgA5A" />
            </button>
            <button
              data-element-id="unlink-device-confirm-button"
              type="button"
              className={DANGER_BUTTON_CLASS}
              onClick={handleClick}
              disabled={isDisabled}
            >
              {isDisabled ? <LoadingSpinner className="w-4 h-4" /> : null}
              <Trans id="ghhuly" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  ) : null;
}
