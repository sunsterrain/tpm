import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./SharedEnvironment.jsx";
let RuntimeEnvironmentSection1;
let RuntimeEnvironmentApi;
var SharedEnvironmentApi = SharedEnvironmentApiImport;
let r = ["development", "staging", "production"],
  o = () => {
    let e = SharedEnvironmentApi.sharedEnv.APP_ENV || SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_APP_ENV || "";
    if (!e) return "production";
    if (!r.includes(e)) throw Error(`APP_ENV must be one of ${r.join(", ")}, got "${e}".`);
    return e;
  },
  a = () => "production" === o(),
  n = () => "development" === o();
RuntimeEnvironmentSection1 = {
  V: () => a() ? "production" : "sandbox",
  o: n,
  C: a
};
let i = "https://www.typingmind.com",
  p = "http://localhost:8151",
  s = e => String(e || "").replace(/\/+$/, ""),
  u = () => {
    let e = s(SharedEnvironmentApi.sharedEnv.INDIVIDUAL_APP_URL || SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL);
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
    configuredURL: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_CLOUD_URL,
    productionURL: "https://cloud.typingmind.com"
  });
RuntimeEnvironmentApi = {
  V: () => d(u()),
  T: u,
  Z: () => n() ? "/api/cors-proxy" : `${u()}/api/cors-proxy`,
  H: c,
  l: () => SharedEnvironmentApi.sharedEnv.INSTANCE_BASE_HOSTNAME || SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME || "typingcloud.com",
  v: () => l({
    configuredURL: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_LICENSE_FALLBACK_URL,
    productionURL: "https://www.typingcloud.com"
  }),
  u: () => {
    let e = s(SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_MCP_CONNECT_URL);
    return e || (a() ? "https://mcp-connect.typingmind.com" : "");
  },
  f: () => a() ? `${c()}/api/openai-proxy/v1/chat/completions` : "/api/openai-proxy/v1/chat/completions",
  x: () => {
    let e = !!(SharedEnvironmentApi.sharedEnv.INDIVIDUAL_APP_URL || SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_INDIVIDUAL_APP_URL);
    return n() && !e ? "" : u();
  },
  o: () => {
    let e = s(SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_TRACKING_API_URL);
    return e || (a() ? "https://track.typingmind.com" : "");
  },
  m: e => [i, p, u()].map(d).includes(e)
};
export { RuntimeEnvironmentApi, RuntimeEnvironmentSection1 };
