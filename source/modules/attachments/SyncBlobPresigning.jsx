import JsCookieJsCookie from "js-cookie";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { Toolbox_r } from "../Toolbox.jsx";
import { T as RuntimeEnvironment_T, RuntimeEnvironment_l } from "../state/RuntimeEnvironment.jsx";
import { C as RuntimeEnvironment_C } from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
let l = {},
  o = {},
  c = e => {
    if ([window.location.origin, resolveApiOrigin(), Toolbox_r(), SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_TUNNEL_BASE_URL, RuntimeEnvironment_T(), ...(RuntimeEnvironment_C() ? ["https://www.typingmind.com", "https://cloud2.typingmind.com"] : [])].filter(Boolean).includes(e)) return true;
    let t = [...(RuntimeEnvironment_C() ? ["typingcloud.com"] : []), RuntimeEnvironment_l().split(":")[0]];
    try {
      let {
        hostname
      } = new URL(e);
      return t.some(e => hostname.endsWith("." + e));
    } catch (error) {
      return console.warn("Invalid baseURL while checking presign URL whitelist:", error), false;
    }
  },
  d = async e => {
    let r = e;
    if (c(e) || (r = window.location.origin), o[r]) return o[r];
    let a = (async () => {
      try {
        let e = await fetch(`${r}/api/sync-v2/blobs/presign`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${JsCookieJsCookie.get("typingmindcloud_token")}`
          }
        });
        if (!e.ok) return console.error("Failed to get presign token from", r, e.status), null;
        return (await e.json()).token;
      } catch (error) {
        return console.error("Error fetching presign token from", r, error), null;
      } finally {
        delete o[r];
      }
    })();
    return o[r] = a, a;
  },
  u = async e => {
    let t = [...new Set(e.map(e => e.url).map(e => new URL(e).origin))],
      r = {};
    return await Promise.all(t.map(async e => {
      if (l[e] && l[e].expiresAt > new Date()) r[e] = l[e].token;else {
        let t = await d(e);
        t && (r[e] = t, l[e] = {
          token: t,
          expiresAt: new Date(Date.now() + 36e5)
        });
      }
    })), e.map(e => {
      let origin = new URL(e.url).origin,
        a = r[origin];
      return a ? {
        blobID: e.blobID,
        url: ((e, t, r) => {
          let uRL = new URL(e);
          if (!c(uRL.origin)) {
            let e = new URL(`${uRL.pathname}${uRL.search}${uRL.hash}`, window.location.origin);
            return e.searchParams.append(t, r), e.toString();
          }
          return uRL.searchParams.append(t, r), uRL.toString();
        })(e.url, "presign_token", a)
      } : (console.warn("No presign token for baseURL", origin), null);
    }).filter(Boolean);
  };
export { u as f };
