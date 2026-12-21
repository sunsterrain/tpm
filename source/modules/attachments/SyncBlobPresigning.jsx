import JsCookieJsCookie from "js-cookie";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { getOverrideSyncEndpoint } from "../Toolbox.jsx";
import {
  getIndividualAppUrl,
  getInstanceBaseHostname,
} from "../state/RuntimeEnvironment.jsx";
import { isProduction } from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
let l = {},
  o = {},
  c = (e) => {
    if (
      [
        window.location.origin,
        resolveApiOrigin(),
        getOverrideSyncEndpoint(),
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_TUNNEL_BASE_URL,
        getIndividualAppUrl(),
        ...(isProduction()
          ? ["https://www.typingmind.com", "https://cloud2.typingmind.com"]
          : []),
      ]
        .filter(Boolean)
        .includes(e)
    )
      return true;
    let t = [
      ...(isProduction() ? ["typingcloud.com"] : []),
      getInstanceBaseHostname().split(":")[0],
    ];
    try {
      let { hostname } = new URL(e);
      return t.some((e) => hostname.endsWith("." + e));
    } catch (error) {
      console.warn(
        "Invalid baseURL while checking presign URL whitelist:",
        error,
      );
      return false;
    }
  },
  d = async (e) => {
    let r = e;
    c(e) || (r = window.location.origin);
    if (o[r]) return o[r];
    let a = (async () => {
      try {
        let e = await fetch(`${r}/api/sync-v2/blobs/presign`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${JsCookieJsCookie.get("typingmindcloud_token")}`,
          },
        });
        if (!e.ok) {
          console.error("Failed to get presign token from", r, e.status);
          return null;
        }
        return (await e.json()).token;
      } catch (error) {
        console.error("Error fetching presign token from", r, error);
        return null;
      } finally {
        delete o[r];
      }
    })();
    o[r] = a;
    return a;
  },
  getBlobPresignTokens = async (e) => {
    let t = [...new Set(e.map((e) => e.url).map((e) => new URL(e).origin))],
      r = {};
    await Promise.all(
      t.map(async (e) => {
        if (l[e] && l[e].expiresAt > new Date()) r[e] = l[e].token;
        else {
          let t = await d(e);
          if (t) {
            r[e] = t;
            l[e] = {
              token: t,
              expiresAt: new Date(Date.now() + 36e5),
            };
          }
        }
      }),
    );
    return e
      .map((e) => {
        let origin = new URL(e.url).origin,
          a = r[origin];
        return a
          ? {
              blobID: e.blobID,
              url: ((e, t, r) => {
                let uRL = new URL(e);
                if (!c(uRL.origin)) {
                  let e = new URL(
                    `${uRL.pathname}${uRL.search}${uRL.hash}`,
                    window.location.origin,
                  );
                  e.searchParams.append(t, r);
                  return e.toString();
                }
                uRL.searchParams.append(t, r);
                return uRL.toString();
              })(e.url, "presign_token", a),
            }
          : (console.warn("No presign token for baseURL", origin), null);
      })
      .filter(Boolean);
  };
export { getBlobPresignTokens };
