import { LicenseKeyDisplay } from "../../../shared/ui/layout/LicenseKeyDisplay.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PaddleThankYouCopyLicenseKeyButton({ className, ...props }: ComponentProps<"div">) {
  return (
    <LicenseKeyDisplay
      data-element-id="paddle-thank-you-copy-license-key-button"
      className={joinClassNames("bg-gray-100", className)}
      {...props}
    />
  );
}
