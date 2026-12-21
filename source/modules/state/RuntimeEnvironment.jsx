import SharedEnvironment from "./SharedEnvironment.jsx";
let items = ["development", "staging", "production"],
  callback = () => {
    let APP_ENV =
      SharedEnvironment.sharedEnv.APP_ENV ||
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_APP_ENV ||
      "";
    if (!APP_ENV) return "production";
    if (!items.includes(APP_ENV))
      throw Error(
        `APP_ENV must be one of ${items.join(", ")}, got "${APP_ENV}".`,
      );
    return APP_ENV;
  },
  isProduction = () => "production" === callback(),
  isDevelopment = () => "development" === callback();
const getBillingEnvironment = () => (isProduction() ? "production" : "sandbox");
let text = "https://www.typingmind.com",
  text2 = "http://localhost:8151",
  callback2 = (value) => String(value || "").replace(/\/+$/, ""),
  getIndividualAppUrl = () => {
    let callback2Result = callback2(
      SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL,
    );
    return callback2Result || (isDevelopment() ? text2 : text);
  },
  callback3 = (url) => {
    try {
      return new URL(url).origin;
    } catch {
      return "";
    }
  },
  callback4 = ({ configuredURL, productionURL }) => {
    let callback2Result = callback2(configuredURL);
    return (
      callback2Result ||
      (isProduction() ? productionURL : getIndividualAppUrl())
    );
  },
  getCloudUrl = () =>
    callback4({
      configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_URL,
      productionURL: "https://cloud.typingmind.com",
    });
const getNormalizedIndividualAppUrl = () => callback3(getIndividualAppUrl());
const getCorsProxyPath = () =>
  isDevelopment()
    ? "/api/cors-proxy"
    : `${getIndividualAppUrl()}/api/cors-proxy`;
const getInstanceBaseHostname = () =>
  SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
  SharedEnvironment.sharedEnv.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME ||
  "typingcloud.com";
const getLicenseFallbackUrl = () =>
  callback4({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_FALLBACK_URL,
    productionURL: "https://www.typingcloud.com",
  });
const getMcpConnectOrigin = () => {
  let callback2Result = callback2(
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
  let isMissing = !!(
    SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL
  );
  return isDevelopment() && !isMissing ? "" : getIndividualAppUrl();
};
const getTrackingApiOrigin = () => {
  let callback2Result = callback2(
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_TRACKING_API_URL,
  );
  return (
    callback2Result || (isProduction() ? "https://track.typingmind.com" : "")
  );
};
const isOwnAppUrl = (value) =>
  [text, text2, getIndividualAppUrl()].map(callback3).includes(value);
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
