import { isAnonymousCloudUser, readCloudUserFromCookie, clampPercent } from "../toolboxHelpers.ts";
import { getIndividualAppUrl } from "../../../services/browser/RuntimeEnvironment.ts";
import SharedEnvironment from "../../../services/api/SharedEnvironment.ts";
import { IS_SELF_HOSTED_BUILD } from "../../../services/storage/ChatStorage.ts";
import type { CloudUser } from "../../../shared/types";

function getDedicatedEndpoint(url: string) {
  try {
    const parsedURL = new URL(url);
    return parsedURL.protocol === "https:" || parsedURL.protocol === "http:"
      ? parsedURL.origin
      : null;
  } catch (error) {
    return null;
  }
}

function getRolloutPercentage(cloudUser: CloudUser) {
  if (!cloudUser.orgID)
    return window.location.origin === getIndividualAppUrl()
      ? clampPercent(SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_SYNC_ROLLOUT_PERCENT)
      : 0;
  const cloudUserFromCookie = readCloudUserFromCookie("org_token");
  return cloudUserFromCookie && String(cloudUserFromCookie.id) !== String(cloudUser.id)
    ? 0
    : clampPercent(SharedEnvironment.sharedEnv.NEXT_PUBLIC_ORG_SYNC_ROLLOUT_PERCENT);
}

function getUserRolloutBucket(userID: string) {
  const hashInput = "dedicated-sync:" + String(userID);
  let hash = 0x811c9dc5;
  for (let index = 0; index < hashInput.length; index++) {
    hash ^= hashInput.charCodeAt(index);
    hash = Math.imul(hash, 0x1000193);
  }
  return (hash >>> 0) % 100;
}

function getRolledOutDedicatedEndpoint() {
  if (IS_SELF_HOSTED_BUILD) return "";
  const dedicatedEndpoint = getDedicatedEndpoint(
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_DEDICATED_SYNC_ENDPOINT!,
  );
  if (!dedicatedEndpoint) return "";
  const cloudUserFromCookie = readCloudUserFromCookie("typingmindcloud_token");
  if (!cloudUserFromCookie) return "";
  const rolloutPercentage = getRolloutPercentage(cloudUserFromCookie);
  if (rolloutPercentage <= 0) return "";
  if (getUserRolloutBucket(cloudUserFromCookie.id) < rolloutPercentage) {
    return dedicatedEndpoint;
  }
  return "";
}

export const getSyncEndpoint = () => {
  if (isAnonymousCloudUser())
    return {
      endpoint: "",
      canFallBack: false,
    };
  const localStorage =
    (window.localStorage && window.localStorage.getItem("__OVERRIDE_SYNC_ENDPOINT")) || "";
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
  const endpoint = getRolledOutDedicatedEndpoint();
  return {
    endpoint,
    canFallBack: !!endpoint,
  };
};
