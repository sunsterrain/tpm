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
import { Stack } from "../../components/ui/Stack.jsx";
import { SlateNote } from "../../components/common/SlateNote.jsx";
import { RedFieldError } from "../../components/common/RedFieldError.jsx";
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
    <Stack mt="4" textAlign="center">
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
        <Stack mt="2">
          <SlateNote>
            <Trans id="qZyW8X" />
          </SlateNote>
          {flag2 ? <RedFieldError role="alert">{flag2}</RedFieldError> : null}
          <Stack
            mt="3"
            layout="column"
            responsiveRow
            className="sm:justify-center"
            gap="2"
          >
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
          </Stack>
        </Stack>
      ) : null}
    </Stack>
  ) : null;
}
