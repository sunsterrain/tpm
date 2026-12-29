import { useState } from "react";
import type { HostConfig } from "../../../shared/types";
import { useLastVerifiedToken, useLicenseKey } from "../../account/accountPreferences.ts";

/** The license of this browser: the key, what the server said about it and the last reminder. */
export function useWorkspaceLicenseState(serverHostConfig: HostConfig) {
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const [licenseVerified, setLicenseVerified] = useState<boolean | null>(
    (!!serverHostConfig.managed && !!serverHostConfig.licenseToken) || null,
  );
  const [licensePayload, setLicensePayload] = useState<any>(null);
  const [licenseError, setLicenseError] = useState<string | null>(null);
  const [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  const [isServerLicenseExpired, setIsServerLicenseExpired] = useState(false);
  const [lastLicenseReminderAt, setLastLicenseReminderAt] = useState(0);
  return {
    licenseKey,
    setLicenseKey,
    licenseVerified,
    setLicenseVerified,
    licensePayload,
    setLicensePayload,
    licenseError,
    setLicenseError,
    lastVerifiedToken,
    setLastVerifiedToken,
    isServerLicenseExpired,
    setIsServerLicenseExpired,
    lastLicenseReminderAt,
    setLastLicenseReminderAt,
  };
}

export type WorkspaceLicense = ReturnType<typeof useWorkspaceLicenseState>;
