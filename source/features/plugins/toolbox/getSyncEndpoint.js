import {
  isAnonymousCloudUser,
  readCloudUserFromCookie,
  clampPercent,
} from "../toolboxHelpers.js";
import { getIndividualAppUrl } from "../../../services/browser/RuntimeEnvironment.js";
import SharedEnvironment from "../../../services/api/SharedEnvironment.js";
import { IS_SELF_HOSTED_BUILD } from "../../../services/storage/ChatStorage.jsx";

function getDedicatedEndpoint(url) {
  try {
    const uRL = new URL(url);
    return uRL.protocol === "https:" || uRL.protocol === "http:"
      ? uRL.origin
      : null;
  } catch (error) {
    return null;
  }
}

function getRolloutPercentage(cloudUser) {
  if (!cloudUser.orgID)
    return window.location.origin === getIndividualAppUrl()
      ? clampPercent(
          SharedEnvironment.sharedEnv
            .NEXT_PUBLIC_INDIVIDUAL_SYNC_ROLLOUT_PERCENT,
        )
      : 0;
  const cloudUserFromCookie = readCloudUserFromCookie("org_token");
  return cloudUserFromCookie &&
    String(cloudUserFromCookie.id) !== String(cloudUser.id)
    ? 0
    : clampPercent(
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_ORG_SYNC_ROLLOUT_PERCENT,
      );
}

function getUserRolloutBucket(userID) {
  const text = "dedicated-sync:" + String(userID);
  let number = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    number ^= text.charCodeAt(index);
    number = Math.imul(number, 0x1000193);
  }
  return (number >>> 0) % 100;
}

export const getSyncEndpoint = () => {
  if (isAnonymousCloudUser())
    return {
      endpoint: "",
      canFallBack: false,
    };
  const localStorage =
    (window.localStorage &&
      window.localStorage.getItem("__OVERRIDE_SYNC_ENDPOINT")) ||
    "";
  if (localStorage)
    return {
      endpoint: localStorage,
      canFallBack: true,
    };
  if (SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_ENDPOINT)
    return {
      endpoint: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_ENDPOINT,
      canFallBack: false,
    };
  const endpoint = (() => {
    if (IS_SELF_HOSTED_BUILD) return "";
    const dedicatedEndpoint = getDedicatedEndpoint(
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_DEDICATED_SYNC_ENDPOINT,
    );
    if (!dedicatedEndpoint) return "";
    const cloudUserFromCookie = readCloudUserFromCookie(
      "typingmindcloud_token",
    );
    if (!cloudUserFromCookie) return "";
    const rolloutPercentage = getRolloutPercentage(cloudUserFromCookie);
    if (rolloutPercentage <= 0) return "";
    if (getUserRolloutBucket(cloudUserFromCookie.id) < rolloutPercentage) {
      return dedicatedEndpoint;
    }
    return "";
  })();
  return {
    endpoint,
    canFallBack: !!endpoint,
  };
};
