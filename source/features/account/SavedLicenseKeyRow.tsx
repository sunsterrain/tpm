import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

import { Text } from "../../shared/ui/Text.tsx";
import { DeviceKeyRow } from "./DeviceKeyRow.tsx";
import type { MouseEventHandler } from "react";

interface SavedLicenseKeyRowProps {
  savedLicenseKey: string;
  onChangeKey: MouseEventHandler<HTMLButtonElement>;
}

/** The saved license key with only its last characters visible. */
export function SavedLicenseKeyRow({ savedLicenseKey, onChangeKey }: SavedLicenseKeyRowProps) {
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
