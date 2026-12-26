import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { DeviceKeyRow } from "./DeviceKeyRow.jsx";

/** The saved license key with only its last characters visible. */
export function SavedLicenseKeyRow({ savedLicenseKey, onChangeKey }) {
  return (
    <DeviceKeyRow>
      <Text growToFill truncate>
        ••••••••••••{savedLicenseKey.slice(-4)}
      </Text>
      <TextLinkButton data-element-id="settings-license-change-key-button" onClick={onChangeKey}>
        <Trans id="D0qSd_" /* Change key */ />
      </TextLinkButton>
    </DeviceKeyRow>
  );
}
