import { Trans } from "@lingui/react";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";

import { TextLink } from "../../shared/ui/TextLink.tsx";
import type { I18n } from "@lingui/core";

interface LicenseErrorMessageProps {
  licenseError: any;
  manageURL: string;
  i18n: I18n;
}

/** Explains why the saved license key stopped working. */
export function LicenseErrorMessage({ licenseError, manageURL, i18n }: LicenseErrorMessageProps) {
  if (licenseError.limitReached)
    return (
      <div>
        <Trans
          id="oMJetb"
          /* Your license key is being used on more devices than its limit allows. Please unlink other... */ components={{
            0: <br />,
            1: (
              <TextLink
                data-element-id="settings-license-limit-manager-link"
                href={manageURL}
                target="_blank"
                rel="noopener noreferrer"
                weight="semibold"
                variant="underline"
              />
            ),
          }}
        />
      </div>
    );
  if (licenseError.deviceUnlinked && licenseError.userMessage)
    return (
      <div>
        {handleI18nMessage({
          i18n,
          message: licenseError.userMessage,
        })}
      </div>
    );
  if (licenseError.deviceUnlinked)
    return (
      <div>
        <Trans
          id="6QICdW" /* This device has been unlinked from your license key. Please enter your license key again t... */
        />
      </div>
    );
  if (licenseError.userMessage)
    return (
      <div>
        {handleI18nMessage({
          i18n,
          message: licenseError.userMessage,
        })}
      </div>
    );
  return null;
}
