/**
 * State of the recovery code requests, kept outside the component so that codes
 * the server already issued are not lost when the security screen is closed and
 * reopened while a request is running.
 */
let cachedRecoveryCodes: any = null;
export const getCachedRecoveryCodes = (userID: string) => {
  if (cachedRecoveryCodes) {
    if (userID && cachedRecoveryCodes.userID === userID) {
      return cachedRecoveryCodes;
    }
    if (userID) {
      cachedRecoveryCodes = null;
    }
    return null;
  }
  return null;
};

export const recoveryCodesListeners = new Set<any>();
export const pendingUserListeners = new Set<any>();
let pendingUserID: any = null;
export const setPendingUserID = (nextUserID: string) => {
  pendingUserID = nextUserID;
  pendingUserListeners.forEach((item) => item(pendingUserID));
};

export const releasePending = (releasedUserID: string) => {
  if (pendingUserID === releasedUserID) {
    pendingUserID = null;
    pendingUserListeners.forEach((item) => item(pendingUserID));
  }
};

let signedInUserID: any = null;
let lastRequestID = 0;
let latestRequestID = 0;
export const nextRequestID = () => {
  lastRequestID += 1;
  return lastRequestID;
};
export function applyRecoveryCodesFromRequest({
  userID,
  requestID,
  codes,
  entryName,
}: {
  userID: string;
  requestID: number | undefined;
  codes: any;
  entryName: string | undefined;
}) {
  const isOutdated = requestID! <= latestRequestID;
  if (!(!!userID && userID === signedInUserID && !isOutdated)) return false;
  latestRequestID = requestID!;
  cachedRecoveryCodes = {
    userID,
    codes,
    entryName,
  };
  recoveryCodesListeners.forEach((item) => item(cachedRecoveryCodes));
  return true;
}

/** True while a request for this user is still running. */
export const isRequestPendingFor = (userID: string) => !!userID && pendingUserID === userID;

export const setSignedInUserID = (userID: string) => {
  signedInUserID = userID;
};

/** Forgets the codes once the user has confirmed they are saved. */
export const clearCachedRecoveryCodes = (userID: string) => {
  if (cachedRecoveryCodes?.userID === userID) {
    cachedRecoveryCodes = null;
  }
};
