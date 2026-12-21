import SharedEnvironment from "./SharedEnvironment.jsx";
let r = ["development", "staging", "production"],
  o = () => {
    let e =
      SharedEnvironment.sharedEnv.APP_ENV ||
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_APP_ENV ||
      "";
    if (!e) return "production";
    if (!r.includes(e))
      throw Error(`APP_ENV must be one of ${r.join(", ")}, got "${e}".`);
    return e;
  },
  isProduction = () => "production" === o(),
  isDevelopment = () => "development" === o();
const getBillingEnvironment = () => (isProduction() ? "production" : "sandbox");
let i = "https://www.typingmind.com",
  p = "http://localhost:8151",
  s = (e) => String(e || "").replace(/\/+$/, ""),
  getIndividualAppUrl = () => {
    let e = s(
      SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL,
    );
    return e || (isDevelopment() ? p : i);
  },
  d = (e) => {
    try {
      return new URL(e).origin;
    } catch {
      return "";
    }
  },
  l = ({ configuredURL, productionURL }) => {
    let r = s(configuredURL);
    return r || (isProduction() ? productionURL : getIndividualAppUrl());
  },
  getCloudUrl = () =>
    l({
      configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_URL,
      productionURL: "https://cloud.typingmind.com",
    });
const getNormalizedIndividualAppUrl = () => d(getIndividualAppUrl());
const getCorsProxyPath = () =>
  isDevelopment()
    ? "/api/cors-proxy"
    : `${getIndividualAppUrl()}/api/cors-proxy`;
const getInstanceBaseHostname = () =>
  SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
  SharedEnvironment.sharedEnv.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME ||
  "typingcloud.com";
const getLicenseFallbackUrl = () =>
  l({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_FALLBACK_URL,
    productionURL: "https://www.typingcloud.com",
  });
const getMcpConnectOrigin = () => {
  let e = s(SharedEnvironment.sharedEnv.NEXT_PUBLIC_MCP_CONNECT_URL);
  return e || (isProduction() ? "https://mcp-connect.typingmind.com" : "");
};
const RuntimeEnvironment = () =>
  isProduction()
    ? `${getCloudUrl()}/api/openai-proxy/v1/chat/completions`
    : "/api/openai-proxy/v1/chat/completions";
const getIndividualAppBaseUrl = () => {
  let e = !!(
    SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL ||
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL
  );
  return isDevelopment() && !e ? "" : getIndividualAppUrl();
};
const getTrackingApiOrigin = () => {
  let e = s(SharedEnvironment.sharedEnv.NEXT_PUBLIC_TRACKING_API_URL);
  return e || (isProduction() ? "https://track.typingmind.com" : "");
};
const isOwnAppUrl = (e) => [i, p, getIndividualAppUrl()].map(d).includes(e);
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
