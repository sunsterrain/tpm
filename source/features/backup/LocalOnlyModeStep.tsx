import { Field } from "../../shared/ui/Field.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { BulletList } from "./ui/BulletList.tsx";
import { RedStrong } from "./ui/RedStrong.tsx";
import { LicenseKeyDisplay } from "../../shared/ui/layout/LicenseKeyDisplay.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface LocalOnlyModeStepProps {
  savedLicenseKey: string;
  hasConfirmed: boolean;
  setHasConfirmed: Dispatch<SetStateAction<boolean>>;
  handleDeleteSearchParams: () => void;
  onLocalOnlyModeConfirmed: () => void;
  isContinuing: boolean;
}

export function LocalOnlyModeStep({
  savedLicenseKey,
  hasConfirmed,
  setHasConfirmed,
  handleDeleteSearchParams,
  onLocalOnlyModeConfirmed,
  isContinuing,
}: LocalOnlyModeStepProps) {
  return (
    <Stack padding="4">
      <Stack weight="semibold" my="2">
        <Trans id="rXS98F" /* Local Only Mode */ />
      </Stack>
      <BulletList>
        <li>
          <Trans
            id="ib3_yS"
            /* <0>Stored on device</0>: Your data is stored only on this device, no one else can see your... */ components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans
            id="G8VkJu"
            /* <0>Unlimited storage</0>: You can store as much data as your device can handle. There is n... */ components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans
            id="reZ4Yn"
            /* <0>Login with License Key</0>: Use your license key to activate the app on a new device. I... */ components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans
            id="Wk4fQl"
            /* <0>Data lost risk</0>: If you lose your device or your browser cache/storage/cookies is cl... */ components={{
              0: <RedStrong />,
            }}
          />
        </li>
      </BulletList>
      <div>
        <Stack my="2">
          <Trans
            id="LFGDRf"
            /* Here is your <0>License Key</0>. <1>Please save this key in a safe place.</1> */ components={{
              0: <b />,
              1: <RedStrong />,
            }}
          />
        </Stack>
        <LicenseKeyDisplay
          data-element-id="data-mode-copy-license-key-button"
          fill="grayMist"
          onClick={() => navigator.clipboard.writeText(savedLicenseKey)}
        >
          {savedLicenseKey}
        </LicenseKeyDisplay>
        <Stack my="2">
          <Trans
            id="d_uOLs"
            /* You will need this license key when you use TypingMind on another device. You will also re... */ components={{
              0: <b />,
            }}
          />
        </Stack>
      </div>
      <Stack my="4">
        <FieldLabel layout="rowStart" gap="1" className="text-red-500">
          <Field
            data-element-id="data-mode-understood-checkbox"
            type="checkbox"
            me="2"
            checked={hasConfirmed}
            onChange={(event) => {
              setHasConfirmed(event.target.checked);
            }}
          />
          <Text scale="sm">
            <Trans
              id="24Fs8p" /* I understand that all of my data (chat messages, agents, prompts, etc.) will be lost if my... */
            />
          </Text>
        </FieldLabel>
      </Stack>
      <Stack my="2" textAlign="center">
        <ActionButton
          loading={isContinuing}
          icon={"→"}
          data-element-id="data-mode-local-confirm-button"
          onClick={() => {
            handleDeleteSearchParams();
            onLocalOnlyModeConfirmed();
          }}
          type="submit"
          gap="2"
          disabled={!hasConfirmed}
        >
          <Trans id="xGVfLh" /* Continue */ />
        </ActionButton>
      </Stack>
    </Stack>
  );
}
