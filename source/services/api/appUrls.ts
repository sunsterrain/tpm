import { IS_SELF_HOSTED_BUILD } from "../storage/ChatStorage.ts";
import {
  isDevelopment,
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
} from "../browser/RuntimeEnvironment.ts";
import SharedEnvironment from "./SharedEnvironment.ts";

export const resolveApiOrigin = (orgURL?: string | null) => {
  if (IS_SELF_HOSTED_BUILD) return window.location.origin;
  if (isDevelopment()) return "";
  if (orgURL) return `https://${orgURL}`;
  return getCloudUrl();
};

export const getApiOrigin = (orgURL?: string | null) => resolveApiOrigin(orgURL);
interface Organization {
  hostname?: string | null;
  [name: string]: any;
}

export function getOrganizationURL(
  organization?: Organization | null,
  { allowCustomDomain = true }: { allowCustomDomain?: boolean } = {},
) {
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
