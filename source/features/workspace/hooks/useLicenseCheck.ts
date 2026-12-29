import type { Dispatch } from "react";
import { verifyLicenseToken } from "../../account/license.ts";
import { useCallback, useRef, useEffect } from "react";
import { verifyLicense as requestLicenseVerification } from "../actions/verifyLicense.ts";
import type { HostConfig } from "../../../shared/types";

/** Checks the license key with the server, once an hour and when the user comes back. */
export function useLicenseCheck({
  setLastVerifiedToken,
  setLicensePayload,
  serverHostConfig,
  user,
  setLicenseVerified,
  lastVerifiedToken,
  setIsServerLicenseExpired,
  setIsLicenseKeyDialogOpen,
  setLicenseError,
  setLicenseKey,
  licenseKey,
}: {
  setLastVerifiedToken: (nextStateOrUpdater: any) => void;
  setLicensePayload: Dispatch<any>;
  serverHostConfig: HostConfig;
  user: Record<string, any> | undefined | null;
  setLicenseVerified: (value: boolean) => void;
  lastVerifiedToken: string | Uint8Array<ArrayBufferLike>;
  setIsServerLicenseExpired: (value: boolean) => void;
  setIsLicenseKeyDialogOpen: (value: boolean) => void;
  setLicenseError: (value: string) => void;
  setLicenseKey: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  licenseKey: string;
}) {
  const applyLicenseToken = async (lastVerifiedToken: string | Uint8Array<ArrayBufferLike>) => {
    setLastVerifiedToken(lastVerifiedToken);
    setLicensePayload(await verifyLicenseToken(lastVerifiedToken));
  };
  const refreshLicenseStatus = useCallback(async () => {
    if (
      serverHostConfig?.managed === true &&
      !serverHostConfig?.requireLicenseKey &&
      user &&
      user.externalUserID === "anonymous"
    ) {
      setLicenseVerified(true);
      return;
    }
    if (!lastVerifiedToken && !serverHostConfig?.licenseToken) {
      setLicenseVerified(false);
      setLicensePayload(null);
      return;
    }
    try {
      const licensePayload = await verifyLicenseToken(
        serverHostConfig?.licenseToken || lastVerifiedToken,
      );
      setLicensePayload(licensePayload);
      setLicenseVerified(true);
      if (
        serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey &&
        user &&
        !serverHostConfig.licenseToken
      ) {
        const exp = licensePayload?.payload?.exp;
        if (exp) {
          const daysLeft = Math.floor((exp - Date.now() / 1000) / 86400);
          console.warn(`License verification failed. Current expiration date: ${daysLeft} days. `);
          if (daysLeft < 3) {
            setIsServerLicenseExpired(true);
          }
        }
      }
    } catch (error) {
      console.error("verifyLastSavedToken failed:", error);
      setLicenseVerified(false);
      setLicensePayload(null);
      if (
        !(
          serverHostConfig?.managed !== true ||
          serverHostConfig?.requireLicenseKey ||
          !user ||
          serverHostConfig.licenseToken
        )
      ) {
        setIsServerLicenseExpired(true);
      }
    }
  }, [
    lastVerifiedToken,
    setLicenseVerified,
    setLicensePayload,
    serverHostConfig,
    user,
    setIsServerLicenseExpired,
  ]);
  const verifyLicense = useCallback(
    (licenseKey: string) =>
      requestLicenseVerification(
        {
          refreshLicenseStatus,
          setIsLicenseKeyDialogOpen,
          setLastVerifiedToken,
          setLicenseError,
          setLicenseKey,
          setLicensePayload,
          setLicenseVerified,
        },
        licenseKey,
      ),
    [
      setLicenseVerified,
      setLicenseError,
      setLicensePayload,
      setLicenseKey,
      setLastVerifiedToken,
      refreshLicenseStatus,
    ],
  );
  const lastCheckedAtRef = useRef(Date.now());
  useEffect(() => {
    if ((serverHostConfig?.managed === true && !serverHostConfig?.requireLicenseKey) || !licenseKey)
      return;
    const verifyAgain = () => {
      lastCheckedAtRef.current = Date.now();
      verifyLicense(licenseKey);
    };
    const intervalID = setInterval(verifyAgain, 3_600_000);
    const handleVisibilitychange = () => {
      const elapsed = Date.now() - lastCheckedAtRef.current;
      if (document.visibilityState === "visible" && elapsed >= 600_000) {
        verifyAgain();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      clearInterval(intervalID);
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [licenseKey, verifyLicense, serverHostConfig?.managed, serverHostConfig?.requireLicenseKey]);
  return { applyLicenseToken, refreshLicenseStatus, verifyLicense };
}
