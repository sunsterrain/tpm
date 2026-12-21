import SharedEnvironment from "./SharedEnvironment.jsx";
let r = ["development", "staging", "production"],
  o = () => {
    let e = SharedEnvironment.sharedEnv.APP_ENV || SharedEnvironment.sharedEnv.NEXT_PUBLIC_APP_ENV || "";
    if (!e) return "production";
    if (!r.includes(e)) throw Error(`APP_ENV must be one of ${r.join(", ")}, got "${e}".`);
    return e;
  },
  a = () => "production" === o(),
  n = () => "development" === o();
const RuntimeEnvironment_V = () => a() ? "production" : "sandbox";
let i = "https://www.typingmind.com",
  p = "http://localhost:8151",
  s = e => String(e || "").replace(/\/+$/, ""),
  u = () => {
    let e = s(SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL || SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL);
    return e || (n() ? p : i);
  },
  d = e => {
    try {
      return new URL(e).origin;
    } catch {
      return "";
    }
  },
  l = ({
    configuredURL,
    productionURL
  }) => {
    let r = s(configuredURL);
    return r || (a() ? productionURL : u());
  },
  c = () => l({
    configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_CLOUD_URL,
    productionURL: "https://cloud.typingmind.com"
  });
const RuntimeEnvironment_V2 = () => d(u());
const RuntimeEnvironment_Z = () => n() ? "/api/cors-proxy" : `${u()}/api/cors-proxy`;
const RuntimeEnvironment_l = () => SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME || SharedEnvironment.sharedEnv.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME || "typingcloud.com";
const RuntimeEnvironment_v = () => l({
  configuredURL: SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_FALLBACK_URL,
  productionURL: "https://www.typingcloud.com"
});
const RuntimeEnvironment_u = () => {
  let e = s(SharedEnvironment.sharedEnv.NEXT_PUBLIC_MCP_CONNECT_URL);
  return e || (a() ? "https://mcp-connect.typingmind.com" : "");
};
const RuntimeEnvironment_f = () => a() ? `${c()}/api/openai-proxy/v1/chat/completions` : "/api/openai-proxy/v1/chat/completions";
const RuntimeEnvironment_x = () => {
  let e = !!(SharedEnvironment.sharedEnv.INDIVIDUAL_APP_URL || SharedEnvironment.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL);
  return n() && !e ? "" : u();
};
const RuntimeEnvironment_o = () => {
  let e = s(SharedEnvironment.sharedEnv.NEXT_PUBLIC_TRACKING_API_URL);
  return e || (a() ? "https://track.typingmind.com" : "");
};
const RuntimeEnvironment_m = e => [i, p, u()].map(d).includes(e);
export { n as o, RuntimeEnvironment_V, a as C };
export { RuntimeEnvironment_o, c as H, RuntimeEnvironment_l, u as T, RuntimeEnvironment_u, RuntimeEnvironment_m, RuntimeEnvironment_Z, RuntimeEnvironment_V2, RuntimeEnvironment_x, RuntimeEnvironment_v, RuntimeEnvironment_f };
