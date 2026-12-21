import {
  A,
  ChatStorageSection2,
  readCloudUserFromCookie,
  clampPercent,
} from "../Toolbox.jsx";
import { getIndividualAppUrl } from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
export const readOVERRIDESYNCENDPOINT = () => {
  if (A())
    return {
      endpoint: "",
      canFallBack: false,
    };
  let e =
    (window.localStorage &&
      window.localStorage.getItem("__OVERRIDE_SYNC_ENDPOINT")) ||
    "";
  if (e)
    return {
      endpoint: e,
      canFallBack: true,
    };
  if (SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_ENDPOINT)
    return {
      endpoint: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_ENDPOINT,
      canFallBack: false,
    };
  let t = (() => {
    if (ChatStorageSection2.f) return "";
    let e = ((e) => {
      try {
        let uRL = new URL(e);
        return "https:" === uRL.protocol || "http:" === uRL.protocol
          ? uRL.origin
          : null;
      } catch (error) {
        return null;
      }
    })(SharedEnvironment.sharedEnv.NEXT_PUBLIC_DEDICATED_SYNC_ENDPOINT);
    if (!e) return "";
    let t = readCloudUserFromCookie("typingmindcloud_token");
    if (!t) return "";
    let r = ((e) => {
      if (!e.orgID)
        return window.location.origin === getIndividualAppUrl()
          ? clampPercent(
              SharedEnvironment.sharedEnv
                .NEXT_PUBLIC_INDIVIDUAL_SYNC_ROLLOUT_PERCENT,
            )
          : 0;
      let t = readCloudUserFromCookie("org_token");
      return t && String(t.id) !== String(e.id)
        ? 0
        : clampPercent(
            SharedEnvironment.sharedEnv.NEXT_PUBLIC_ORG_SYNC_ROLLOUT_PERCENT,
          );
    })(t);
    return r <= 0
      ? ""
      : ((e) => {
            let t = "dedicated-sync:" + String(e),
              r = 0x811c9dc5;
            for (let e = 0; e < t.length; e++) {
              r ^= t.charCodeAt(e);
              r = Math.imul(r, 0x1000193);
            }
            return (r >>> 0) % 100;
          })(t.id) < r
        ? e
        : "";
  })();
  return {
    endpoint: t,
    canFallBack: !!t,
  };
};
