import { IS_SELF_HOSTED_BUILD } from "../storage/ChatStorage.jsx";
import {
  isDevelopment,
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
} from "../browser/RuntimeEnvironment.js";
import SharedEnvironment from "./SharedEnvironment.js";

export const resolveApiOrigin = (orgURL) =>
  IS_SELF_HOSTED_BUILD
    ? window.location.origin
    : isDevelopment()
      ? ""
      : orgURL
        ? `https://${orgURL}`
        : getCloudUrl();

export const getApiOrigin = (orgURL) => resolveApiOrigin(orgURL);
export function getOrganizationURL(
  organization,
  { allowCustomDomain = true } = {},
) {
  let hostname;
  let text = "https";
  if (organization) {
    if (organization.hostname && (allowCustomDomain || IS_SELF_HOSTED_BUILD)) {
      hostname = organization.hostname;
      if (hostname.split(":")[0] === "localhost") {
        text = "http";
      }
    } else {
      const INSTANCE_BASE_HOSTNAME = isDevelopment()
        ? SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
          "typingcloud.local:18151"
        : getInstanceBaseHostname();
      hostname = `${organization.subdomain}.${INSTANCE_BASE_HOSTNAME}`;
    }
  } else {
    const uRL = new URL(getIndividualAppUrl());
    text = uRL.protocol.replace(":", "");
    hostname = uRL.host;
  }
  return `${text}://${hostname}`;
}
