import Cookies from "js-cookie";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { getOverrideSyncEndpoint } from "../Toolbox.jsx";
import {
  getIndividualAppUrl,
  getInstanceBaseHostname,
} from "../state/RuntimeEnvironment.jsx";
import { isProduction } from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
const options = {};
const pendingTokens = {};
const isTrustedOrigin = (url) => {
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
  const items = [
    ...(isProduction() ? ["typingcloud.com"] : []),
    getInstanceBaseHostname().split(":")[0],
  ];
  try {
    const { hostname } = new URL(url);
    return items.some((item) => hostname.endsWith("." + item));
  } catch (error) {
    console.warn(
      "Invalid baseURL while checking presign URL whitelist:",
      error,
    );
    return false;
  }
};
const getPresignToken = async (url) => {
  let origin = url;
  if (!isTrustedOrigin(url)) {
    origin = window.location.origin;
  }
  if (pendingTokens[origin]) return pendingTokens[origin];
  const presignToken = (async () => {
    try {
      const response = await fetch(`${origin}/api/sync-v2/blobs/presign`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${Cookies.get("typingmindcloud_token")}`,
        },
      });
      if (!response.ok) {
        console.error(
          "Failed to get presign token from",
          origin,
          response.status,
        );
        return null;
      }
      return (await response.json()).token;
    } catch (error) {
      console.error("Error fetching presign token from", origin, error);
      return null;
    } finally {
      delete pendingTokens[origin];
    }
  })();
  pendingTokens[origin] = presignToken;
  return presignToken;
};
const getBlobPresignTokens = async (items) => {
  const items2 = [
    ...new Set(items.map((item) => item.url).map((url) => new URL(url).origin)),
  ];
  const options3 = {};
  await Promise.all(
    items2.map(async (item) => {
      if (options[item] && options[item].expiresAt > new Date())
        options3[item] = options[item].token;
      else {
        const callback2Result = await getPresignToken(item);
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
      const origin = new URL(item.url).origin;
      const options3Entry = options3[origin];
      return options3Entry
        ? {
            blobID: item.blobID,
            url: ((url, value, value2) => {
              const uRL = new URL(url);
              if (!isTrustedOrigin(uRL.origin)) {
                const uRL2 = new URL(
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
