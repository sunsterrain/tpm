import { LicenseKeyDisplay } from "../../../shared/ui/layout/LicenseKeyDisplay.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function PaddleThankYouCopyLicenseKeyButton(props: StackProps) {
  return (
    <LicenseKeyDisplay
      data-element-id="paddle-thank-you-copy-license-key-button"
      className="bg-gray-100"
      {...props}
    />
  );
}
