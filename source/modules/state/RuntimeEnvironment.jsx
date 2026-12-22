import SharedEnvironment from "./SharedEnvironment.jsx";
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
const isProduction = () => getAppEnv() === "production";
const isDevelopment = () => getAppEnv() === "development";
const getBillingEnvironment = () => (isProduction() ? "production" : "sandbox");
const text = "https://www.typingmind.com";
const url = "http://localhost:8151";
const getConfiguredURL = (configuredURL) =>
  String(configuredURL || "").replace(/\/+$/, "");
const getIndividualAppUrl = () => {
  const callback2Result = getConfiguredURL(
    SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL,
  );
  return callback2Result || (isDevelopment() ? url : text);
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
const getCloudUrl = () =>
  getLicenseFallbackUrl2({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_URL,
    productionURL: "https://cloud.typingmind.com",
  });
const getNormalizedIndividualAppUrl = () =>
  getNormalizedIndividualAppUrl2(getIndividualAppUrl());
const getCorsProxyPath = () =>
  isDevelopment()
    ? "/api/cors-proxy"
    : `${getIndividualAppUrl()}/api/cors-proxy`;
const getInstanceBaseHostname = () =>
  SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
  SharedEnvironment.sharedEnv.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME ||
  "typingcloud.com";
const getLicenseFallbackUrl = () =>
  getLicenseFallbackUrl2({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_FALLBACK_URL,
    productionURL: "https://www.typingcloud.com",
  });
const getMcpConnectOrigin = () => {
  const callback2Result = getConfiguredURL(
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_MCP_CONNECT_URL,
  );
  return (
    callback2Result ||
    (isProduction() ? "https://mcp-connect.typingmind.com" : "")
  );
};
const RuntimeEnvironment = () =>
  isProduction()
    ? `${getCloudUrl()}/api/openai-proxy/v1/chat/completions`
    : "/api/openai-proxy/v1/chat/completions";
const getIndividualAppBaseUrl = () => {
  const isMissing = !!(
    SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL
  );
  return isDevelopment() && !isMissing ? "" : getIndividualAppUrl();
};
const getTrackingApiOrigin = () => {
  const callback2Result = getConfiguredURL(
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_TRACKING_API_URL,
  );
  return (
    callback2Result || (isProduction() ? "https://track.typingmind.com" : "")
  );
};
const isOwnAppUrl = (origin) =>
  [text, url, getIndividualAppUrl()]
    .map(getNormalizedIndividualAppUrl2)
    .includes(origin);
export { isDevelopment, getBillingEnvironment, isProduction };
export {
  getTrackingApiOrigin,
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
  getMcpConnectOrigin,
  isOwnAppUrl,
  getCorsProxyPath,
  getNormalizedIndividualAppUrl,
  getIndividualAppBaseUrl,
  getLicenseFallbackUrl,
  RuntimeEnvironment,
};
