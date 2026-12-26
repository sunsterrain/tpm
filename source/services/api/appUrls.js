import { IS_SELF_HOSTED_BUILD } from "../storage/ChatStorage.js";
import {
  isDevelopment,
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
} from "../browser/RuntimeEnvironment.js";
import SharedEnvironment from "./SharedEnvironment.js";

export const resolveApiOrigin = (orgURL) => {
  if (IS_SELF_HOSTED_BUILD) return window.location.origin;
  if (isDevelopment()) return "";
  if (orgURL) return `https://${orgURL}`;
  return getCloudUrl();
};

export const getApiOrigin = (orgURL) => resolveApiOrigin(orgURL);
export function getOrganizationURL(organization, { allowCustomDomain = true } = {}) {
  let hostname;
  let protocol = "https";
  if (organization) {
    if (organization.hostname && (allowCustomDomain || IS_SELF_HOSTED_BUILD)) {
      hostname = organization.hostname;
      if (hostname.split(":")[0] === "localhost") {
        protocol = "http";
      }
    } else {
      const INSTANCE_BASE_HOSTNAME = isDevelopment()
        ? SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME || "typingcloud.local:18151"
        : getInstanceBaseHostname();
      hostname = `${organization.subdomain}.${INSTANCE_BASE_HOSTNAME}`;
    }
  } else {
    const parsedURL = new URL(getIndividualAppUrl());
    protocol = parsedURL.protocol.replace(":", "");
    hostname = parsedURL.host;
  }
  return `${protocol}://${hostname}`;
}
