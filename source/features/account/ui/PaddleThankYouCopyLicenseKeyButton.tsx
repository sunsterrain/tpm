import { LicenseKeyDisplay } from "../../../shared/ui/layout/LicenseKeyDisplay.tsx";
import type { ComponentProps } from "react";

export function PaddleThankYouCopyLicenseKeyButton(props: ComponentProps<"div">) {
  return (
    <LicenseKeyDisplay
      data-element-id="paddle-thank-you-copy-license-key-button"
      className="bg-gray-100"
      {...props}
    />
  );
}
