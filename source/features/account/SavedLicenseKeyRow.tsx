import type { ComponentProps, MouseEventHandler } from "react";
import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

function DeviceKeyRow(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10 flex items-center gap-3 rounded-xl text-base px-4 h-11"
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
      <span className="grow truncate">••••••••••••{savedLicenseKey.slice(-4)}</span>
      <TextLinkButton data-element-id="settings-license-change-key-button" onClick={onChangeKey}>
        <Trans id="Change key" />
      </TextLinkButton>
    </DeviceKeyRow>
  );
}
