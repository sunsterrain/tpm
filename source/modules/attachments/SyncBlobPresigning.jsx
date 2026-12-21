import JsCookieJsCookie from "js-cookie";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { getOverrideSyncEndpoint } from "../Toolbox.jsx";
import {
  getIndividualAppUrl,
  getInstanceBaseHostname,
} from "../state/RuntimeEnvironment.jsx";
import { isProduction } from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
let options = {},
  options2 = {},
  callback = (url) => {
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
        .includes(url)
    )
      return true;
    let items = [
      ...(isProduction() ? ["typingcloud.com"] : []),
      getInstanceBaseHostname().split(":")[0],
    ];
    try {
      let { hostname } = new URL(url);
      return items.some((item) => hostname.endsWith("." + item));
    } catch (error) {
      console.warn(
        "Invalid baseURL while checking presign URL whitelist:",
        error,
      );
      return false;
    }
  },
  callback2 = async (url) => {
    let value = url;
    callback(url) || (value = window.location.origin);
    if (options2[value]) return options2[value];
    let value2 = (async () => {
      try {
        let response = await fetch(`${value}/api/sync-v2/blobs/presign`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${JsCookieJsCookie.get("typingmindcloud_token")}`,
          },
        });
        if (!response.ok) {
          console.error(
            "Failed to get presign token from",
            value,
            response.status,
          );
          return null;
        }
        return (await response.json()).token;
      } catch (error) {
        console.error("Error fetching presign token from", value, error);
        return null;
      } finally {
        delete options2[value];
      }
    })();
    options2[value] = value2;
    return value2;
  },
  getBlobPresignTokens = async (items) => {
    let items2 = [
        ...new Set(
          items.map((item) => item.url).map((item) => new URL(item).origin),
        ),
      ],
      options3 = {};
    await Promise.all(
      items2.map(async (item) => {
        if (options[item] && options[item].expiresAt > new Date())
          options3[item] = options[item].token;
        else {
          let callback2Result = await callback2(item);
          if (callback2Result) {
            options3[item] = callback2Result;
            options[item] = {
              token: callback2Result,
              expiresAt: new Date(Date.now() + 36e5),
            };
          }
        }
      }),
    );
    return items
      .map((item) => {
        let origin = new URL(item.url).origin,
          options3Entry = options3[origin];
        return options3Entry
          ? {
              blobID: item.blobID,
              url: ((url, value, value2) => {
                let uRL = new URL(url);
                if (!callback(uRL.origin)) {
                  let uRL2 = new URL(
                    `${uRL.pathname}${uRL.search}${uRL.hash}`,
                    window.location.origin,
                  );
                  uRL2.searchParams.append(value, value2);
                  return uRL2.toString();
                }
                uRL.searchParams.append(value, value2);
                return uRL.toString();
              })(item.url, "presign_token", options3Entry),
            }
          : (console.warn("No presign token for baseURL", origin), null);
      })
      .filter(Boolean);
  };
export { getBlobPresignTokens };
