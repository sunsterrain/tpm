import { isRequestPendingFor, pendingUserListeners } from "./recoveryCodesRequestState.ts";
import { useEffect, useState } from "react";

/** True while this user still has a request running that will bring new recovery codes. */
export function useRequestPending(currentUserID: string) {
  const [isRequestPending, setIsRequestPending] = useState(() =>
    isRequestPendingFor(currentUserID),
  );
  useEffect(() => {
    const updatePendingState = () => setIsRequestPending(isRequestPendingFor(currentUserID));
    pendingUserListeners.add(updatePendingState);
    updatePendingState();
    return () => {
      pendingUserListeners.delete(updatePendingState);
    };
  }, [currentUserID]);
  return isRequestPending;
}
