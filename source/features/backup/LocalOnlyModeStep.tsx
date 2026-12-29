import { Field } from "../../shared/ui/Field.tsx";

import { Trans } from "@lingui/react";
import { BulletList } from "./ui/BulletList.tsx";
import { RedStrong } from "./ui/RedStrong.tsx";
import { LicenseKeyDisplay } from "../../shared/ui/layout/LicenseKeyDisplay.tsx";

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
    <div className="p-4">
      <div className="font-semibold my-2">
        <Trans id="Local Only Mode" />
      </div>
      <BulletList>
        <li>
          <Trans
            id="<0>Stored on device</0>: Your data is stored only on this device, no one else can see your data. If you need to use TypingMind on another device you need to export/import manually."
            components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans
            id="<0>Unlimited storage</0>: You can store as much data as your device can handle. There is no limit set by the app."
            components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans
            id="<0>Login with License Key</0>: Use your license key to activate the app on a new device. If you lose your license key, recover it from your receipt email."
            components={{
              0: <b />,
            }}
          />
        </li>
        <li>
          <Trans
            id="<0>Data lost risk</0>: If you lose your device or your browser cache/storage/cookies is cleared, you will lose all your data. Make sure to backup your data regularly using our export feature."
            components={{
              0: <RedStrong />,
            }}
          />
        </li>
      </BulletList>
      <div>
        <div className="my-2">
          <Trans
            id="Here is your <0>License Key</0>. <1>Please save this key in a safe place.</1>"
            components={{
              0: <b />,
              1: <RedStrong />,
            }}
          />
        </div>
        <LicenseKeyDisplay
          data-element-id="data-mode-copy-license-key-button"
          className="bg-gray-100"
          onClick={() => navigator.clipboard.writeText(savedLicenseKey)}
        >
          {savedLicenseKey}
        </LicenseKeyDisplay>
        <div className="my-2">
          <Trans
            id="You will need this license key when you use TypingMind on another device. You will also receive a receipt and a license key <0>in your email shortly</0>."
            components={{
              0: <b />,
            }}
          />
        </div>
      </div>
      <div className="my-4">
        <label className="flex items-center justify-start gap-1 text-red-500">
          <Field
            data-element-id="data-mode-understood-checkbox"
            type="checkbox"
            className="me-2"
            checked={hasConfirmed}
            onChange={(event) => {
              setHasConfirmed(event.target.checked);
            }}
          />
          <span className="text-sm">
            <Trans id="I understand that all of my data (chat messages, agents, prompts, etc.) will be lost if my browser cache or site data is cleared." />
          </span>
        </label>
      </div>
      <div className="my-2 text-center">
        <ActionButton
          loading={isContinuing}
          icon={"→"}
          data-element-id="data-mode-local-confirm-button"
          onClick={() => {
            handleDeleteSearchParams();
            onLocalOnlyModeConfirmed();
          }}
          type="submit"
          className="gap-2"
          disabled={!hasConfirmed}
        >
          <Trans id="Continue" />
        </ActionButton>
      </div>
    </div>
  );
}
