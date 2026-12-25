import { verifyLicenseToken } from "../../account/license.js";
import { useCallback, useRef, useEffect } from "react";
import { interval } from "../actions/interval.js";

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
}) {
  const applyLicenseToken = async (lastVerifiedToken) => {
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
          const daysLeft = Math.floor((exp - Date.now() / 1e3) / 86400);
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
    (licenseKey) =>
      interval(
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
  const nowRef = useRef(Date.now());
  useEffect(() => {
    if ((serverHostConfig?.managed === true && !serverHostConfig?.requireLicenseKey) || !licenseKey)
      return;
    const interval = () => {
      nowRef.current = Date.now();
      verifyLicense(licenseKey);
    };
    const intervalID = setInterval(interval, 36e5);
    const handleVisibilitychange = () => {
      const amount = Date.now() - nowRef.current;
      if (document.visibilityState === "visible" && amount >= 6e5) {
        interval();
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
