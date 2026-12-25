import SharedEnvironment from "../api/SharedEnvironment.js";

const items = ["development", "staging", "production"];
const getAppEnv = () => {
  const APP_ENV =
    SharedEnvironment.sharedEnv.APP_ENV ||
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_APP_ENV ||
    "";
  if (!APP_ENV) return "production";
  if (!items.includes(APP_ENV))
    throw Error(
      `APP_ENV must be one of ${items.join(", ")}, got "${APP_ENV}".`,
    );
  return APP_ENV;
};

export const isProduction = () => getAppEnv() === "production";
export const isDevelopment = () => getAppEnv() === "development";
export const getBillingEnvironment = () =>
  isProduction() ? "production" : "sandbox";
const text = "https://www.typingmind.com";
const url = "http://localhost:8151";
const getConfiguredURL = (configuredURL) =>
  String(configuredURL || "").replace(/\/+$/, "");

export const getIndividualAppUrl = () => {
  const configuredURL = getConfiguredURL(
    SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL,
  );
  return configuredURL || (isDevelopment() ? url : text);
};

const getNormalizedIndividualAppUrl2 = (url) => {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
};

const getLicenseFallbackUrl2 = ({ configuredURL, productionURL }) => {
  const callback2Result = getConfiguredURL(configuredURL);
  return (
    callback2Result || (isProduction() ? productionURL : getIndividualAppUrl())
  );
};

export const getCloudUrl = () =>
  getLicenseFallbackUrl2({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_URL,
    productionURL: "https://cloud.typingmind.com",
  });

export const getNormalizedIndividualAppUrl = () =>
  getNormalizedIndividualAppUrl2(getIndividualAppUrl());

export const getCorsProxyPath = () =>
  isDevelopment()
    ? "/api/cors-proxy"
    : `${getIndividualAppUrl()}/api/cors-proxy`;

export const getInstanceBaseHostname = () =>
  SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
  SharedEnvironment.sharedEnv.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME ||
  "typingcloud.com";

export const getLicenseFallbackUrl = () =>
  getLicenseFallbackUrl2({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_FALLBACK_URL,
    productionURL: "https://www.typingcloud.com",
  });

export const getMcpConnectOrigin = () => {
  const configuredURL = getConfiguredURL(
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_MCP_CONNECT_URL,
  );
  return (
    configuredURL ||
    (isProduction() ? "https://mcp-connect.typingmind.com" : "")
  );
};

export const RuntimeEnvironment = () =>
  isProduction()
    ? `${getCloudUrl()}/api/openai-proxy/v1/chat/completions`
    : "/api/openai-proxy/v1/chat/completions";

export const getIndividualAppBaseUrl = () => {
  const isMissing = !!(
    SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL
  );
  return isDevelopment() && !isMissing ? "" : getIndividualAppUrl();
};

export const getTrackingApiOrigin = () => {
  const configuredURL = getConfiguredURL(
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_TRACKING_API_URL,
  );
  return (
    configuredURL || (isProduction() ? "https://track.typingmind.com" : "")
  );
};

export const isOwnAppUrl = (origin) =>
  [text, url, getIndividualAppUrl()]
    .map(getNormalizedIndividualAppUrl2)
    .includes(origin);
