import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

import { Text } from "../../shared/ui/Text.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEventHandler } from "react";

function DeviceKeyRow(props: StackProps) {
  return (
    <Stack
      tone="strong"
      fill="slate"
      layout="row"
      align="center"
      gap="3"
      rounded="xl"
      textSize="base"
      px="4"
      h="11"
      {...props}
    />
  );
}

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
