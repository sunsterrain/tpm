import { useEffect } from "react";

export function useScreenWakeLock(isEnabled: boolean) {
  useEffect(() => {
    if (!isEnabled || !navigator.wakeLock) return;
    let isActive = true;
    let isRequesting = false;
    let wakeLock: WakeLockSentinel | null = null;
    const requestWakeLock = async () => {
      if (isActive && !isRequesting && !wakeLock && document.visibilityState === "visible") {
        isRequesting = true;
        try {
          const wakeLockSentinel = await navigator.wakeLock.request("screen");
          if (!isActive) {
            await wakeLockSentinel.release();
            return;
          }
          wakeLock = wakeLockSentinel;
          wakeLockSentinel.addEventListener("release", () => {
            if (wakeLock === wakeLockSentinel) {
              wakeLock = null;
            }
          });
        } catch {
        } finally {
          isRequesting = false;
        }
      }
    };
    const handleVisibilitychange = () => {
      if (document.visibilityState === "visible") {
        requestWakeLock();
      }
    };
    requestWakeLock();
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      isActive = false;
      document.removeEventListener("visibilitychange", handleVisibilitychange);
      wakeLock?.release().catch(() => {});
      wakeLock = null;
    };
  }, [isEnabled]);
}
