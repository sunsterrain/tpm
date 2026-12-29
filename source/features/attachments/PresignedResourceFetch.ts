import { getOrCreateCachedValue, getCachedValue } from "../../services/api/ClientCache.ts";
import {
  fetchUrl,
  BlockedAddressError,
} from "../../shared/utils/PublicNetworkAddressValidation.ts";

const headers = {
  "Cache-Control": "no-cache",
};

let isDirectFetchBlocked = false;
const getBlobCacheKey = (url: string) => {
  const parsedURL = new URL(url);
  parsedURL.searchParams.delete("presign_token");
  return "file-blob-" + parsedURL.toString();
};

export const cacheUploadedBlob = async ({ url, blob }: { url: string; blob: Blob }) => {
  if (url && blob instanceof Blob) {
    try {
      await getOrCreateCachedValue({
        cacheKey: getBlobCacheKey(url),
        cacheGroup: "file_blobs",
        expireInSeconds: 604800,
        fn: async () => blob,
      });
    } catch (error: any) {
      console.warn("Unable to cache uploaded file:", error);
    }
  }
};

export const readCachedFileBlob = async (url: string) => {
  if (!url) return null;
  try {
    const cachedValue = await getCachedValue(getBlobCacheKey(url));
    return cachedValue?.value instanceof Blob ? cachedValue.value : null;
  } catch (error: any) {
    console.warn("Unable to read cached file:", error);
    return null;
  }
};

const getResponse = async (url: string, abortController: RequestInit) => {
  if (
    (!abortController.redirect || abortController.redirect === "follow") &&
    !isDirectFetchBlocked
  ) {
    try {
      const parsedURL = new URL(url, window.location.href);
      parsedURL.searchParams.set("cors", "1");
      const response = await fetch(parsedURL.toString(), abortController);
      if (!(response.redirected && !response.ok)) return response;
    } catch (error: any) {
      if (error.name === "AbortError") throw error;
      isDirectFetchBlocked = true;
    }
  }
  return fetch(url, {
    ...abortController,
    headers,
  });
};

function isSyncBlobURL(url: string) {
  try {
    return new URL(url, window.location.href).pathname.includes("/api/sync-v2/blobs/");
  } catch {
    return false;
  }
}

const getUrl = async (url: string, abortController: Record<string, any> = {}) => {
  abortController.signal?.throwIfAborted();
  const cachedFileBlob = await readCachedFileBlob(url);
  abortController.signal?.throwIfAborted();
  if (cachedFileBlob) {
    return new Response(cachedFileBlob);
  }
  if (String(url).startsWith("data:")) {
    return fetch(url, abortController);
  }
  if (isSyncBlobURL(url)) {
    return getResponse(url, abortController);
  }
  return fetchUrl(url, {
    ...abortController,
    headers,
  });
};

const sleep = (delayMs: number) => new Promise<any>((resolve) => setTimeout(resolve, delayMs));

const retry = async (operation: () => void, maxAttempts = 3, retryDelayMs = 2000) => {
  for (let index = 0; index < maxAttempts; index++) {
    try {
      return await operation();
    } catch (error: any) {
      if (
        error.name === "AbortError" ||
        error instanceof BlockedAddressError ||
        index === maxAttempts - 1
      )
        throw error;
      const delayMs = index * retryDelayMs;
      console.warn(`Attempt ${index + 1} failed, retrying in ${delayMs}ms...`, error);
      await sleep(delayMs);
    }
  }
};

const dedupeInFlight = (downloadPresignedBlob: (...args: any[]) => any) => {
  const cachedDownloads = new Map<any, any>();
  return async (...args: any[]) => {
    const json = JSON.stringify(args);
    if (cachedDownloads.has(json)) return cachedDownloads.get(json);
    const pendingDownload = await downloadPresignedBlob(...args);
    cachedDownloads.set(json, pendingDownload);
    return pendingDownload;
  };
};

const downloadPresignedBlob = async function (
  url: string,
  abortController: Record<string, any> = {},
) {
  return await retry(async () => {
    abortController.signal?.throwIfAborted();
    const response = await getUrl(url, abortController);
    if (!response.ok) throw Error(`HTTP error! status: ${response.status}`);
    const blob = await response.blob();
    const fileReader = new FileReader();
    return new Promise<any>((resolve, reject) => {
      fileReader.onload = function (event) {
        resolve(event.target!.result);
      };
      fileReader.onerror = function (error) {
        reject(error);
      };
      fileReader.readAsDataURL(blob);
    });
  });
};

const downloadPresignedBlobOnce = dedupeInFlight(downloadPresignedBlob);
export const fetchPresignedText = dedupeInFlight(async function (url: string) {
  return await retry(async () => {
    const response = await getUrl(url);
    if (!response.ok) throw Error(`HTTP error! status: ${response.status}`);
    return await response.text();
  });
});

export const fetchPresignedBlob = dedupeInFlight(async function (url: string) {
  return await retry(async () => {
    const response = await getUrl(url);
    if (!response.ok) throw Error(`HTTP error! status: ${response.status}`);
    return await response.blob();
  });
});

export const fetchResourceBlob = (
  url: string,
  requestOptions?: { signal: AbortSignal; redirect: string },
) => (requestOptions ? downloadPresignedBlob(url, requestOptions) : downloadPresignedBlobOnce(url));
