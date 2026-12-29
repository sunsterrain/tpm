import Cookies from "js-cookie";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { getOverrideSyncEndpoint } from "../plugins/Toolbox.ts";
import {
  getIndividualAppUrl,
  getInstanceBaseHostname,
  isProduction,
} from "../../services/browser/RuntimeEnvironment.ts";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import type { BlobSyncState } from "../../shared/types";

const cachedTokens: Record<string, any> = {};
const pendingTokens: Record<string, any> = {};
const isTrustedOrigin = (url: string) => {
  if (
    [
      window.location.origin,
      resolveApiOrigin(),
      getOverrideSyncEndpoint(),
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_TUNNEL_BASE_URL,
      getIndividualAppUrl(),
      ...(isProduction() ? ["https://www.typingmind.com", "https://cloud2.typingmind.com"] : []),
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
    console.warn("Invalid baseURL while checking presign URL whitelist:", error);
    return false;
  }
};

const getPresignToken = async (url: string) => {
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
        console.error("Failed to get presign token from", origin, response.status);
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

function appendTrustedParameter(url: string, paramName: string, paramValue: string) {
  const parsedURL = new URL(url);
  if (!isTrustedOrigin(parsedURL.origin)) {
    const sameOriginURL = new URL(
      `${parsedURL.pathname}${parsedURL.search}${parsedURL.hash}`,
      window.location.origin,
    );
    sameOriginURL.searchParams.append(paramName, paramValue);
    return sameOriginURL.toString();
  }
  parsedURL.searchParams.append(paramName, paramValue);
  return parsedURL.toString();
}

export const getBlobPresignTokens = async (
  items: (BlobSyncState | { url: string })[] | BlobSyncState[] | { url: string | undefined }[],
) => {
  const blobOrigins = [
    ...new Set(items.map((item: any) => item.url).map((url: string) => new URL(url).origin)),
  ];
  const presignTokensByOrigin: Record<string, any> = {};
  await Promise.all(
    blobOrigins.map(async (blobOrigin) => {
      if (cachedTokens[blobOrigin] && cachedTokens[blobOrigin].expiresAt > new Date())
        presignTokensByOrigin[blobOrigin] = cachedTokens[blobOrigin].token;
      else {
        const presignToken = await getPresignToken(blobOrigin);
        if (presignToken) {
          presignTokensByOrigin[blobOrigin] = presignToken;
          cachedTokens[blobOrigin] = {
            token: presignToken,
            expiresAt: new Date(Date.now() + 3_600_000),
          };
        }
      }
    }),
  );
  return items
    .map((item: any) => {
      const origin = new URL(item.url).origin;
      const presignToken = presignTokensByOrigin[origin];
      if (presignToken) {
        return {
          blobID: item.blobID,
          url: appendTrustedParameter(item.url, "presign_token", presignToken),
        };
      }
      console.warn("No presign token for baseURL", origin);
      return null;
    })
    .filter(Boolean);
};
