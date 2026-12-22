import "process";
import {
  getOrCreateCachedValue,
  getCachedValue,
} from "../state/ClientCache.jsx";
import {
  fetchUrl,
  BlockedAddressError,
} from "../state/PublicNetworkAddressValidation.jsx";
const headers = {
  "Cache-Control": "no-cache",
};
let flag = false;
const getBlobCacheKey = (url) => {
  const uRL = new URL(url);
  uRL.searchParams.delete("presign_token");
  return "file-blob-" + uRL.toString();
};
const handleUrlBlob = async ({ url, blob }) => {
  if (url && blob instanceof Blob) {
    try {
      await getOrCreateCachedValue({
        cacheKey: getBlobCacheKey(url),
        cacheGroup: "file_blobs",
        expireInSeconds: 604800,
        fn: async () => blob,
      });
    } catch (error) {
      console.warn("Unable to cache uploaded file:", error);
    }
  }
};
const readCachedFileBlob = async (url) => {
  if (!url) return null;
  try {
    const cachedValue = await getCachedValue(getBlobCacheKey(url));
    return cachedValue?.value instanceof Blob ? cachedValue.value : null;
  } catch (error) {
    console.warn("Unable to read cached file:", error);
    return null;
  }
};
const getResponse = async (url, abortController) => {
  if (
    (!abortController.redirect || abortController.redirect === "follow") &&
    !flag
  ) {
    try {
      const uRL = new URL(url, window.location.href);
      uRL.searchParams.set("cors", "1");
      const response = await fetch(uRL.toString(), abortController);
      if (!(response.redirected && !response.ok)) return response;
    } catch (error) {
      if (error.name === "AbortError") throw error;
      flag = true;
    }
  }
  return fetch(url, {
    ...abortController,
    headers,
  });
};
const getUrl = async (url, abortController = {}) => {
  abortController.signal?.throwIfAborted();
  const cachedFileBlob = await readCachedFileBlob(url);
  abortController.signal?.throwIfAborted();
  if (cachedFileBlob) {
    return new Response(cachedFileBlob);
  }
  if (String(url).startsWith("data:")) {
    return fetch(url, abortController);
  }
  if (
    ((url) => {
      try {
        return new URL(url, window.location.href).pathname.includes(
          "/api/sync-v2/blobs/",
        );
      } catch {
        return false;
      }
    })(url)
  ) {
    return getResponse(url, abortController);
  }
  return fetchUrl(url, {
    ...abortController,
    headers,
  });
};
const sleep = (value) => new Promise((resolve) => setTimeout(resolve, value));
const retry = async (callback6, value = 3, value2 = 2e3) => {
  for (let index = 0; index < value; index++) {
    try {
      return await callback6();
    } catch (error) {
      if (
        error.name === "AbortError" ||
        error instanceof BlockedAddressError ||
        index === value - 1
      )
        throw error;
      const value3 = index * value2;
      console.warn(
        `Attempt ${index + 1} failed, retrying in ${value3}ms...`,
        error,
      );
      await sleep(value3);
    }
  }
};
const dedupeInFlight = (downloadPresignedBlob) => {
  const map = new Map();
  return async (...args) => {
    const json = JSON.stringify(args);
    if (map.has(json)) return map.get(json);
    const callback6Result = await downloadPresignedBlob(...args);
    map.set(json, callback6Result);
    return callback6Result;
  };
};
const downloadPresignedBlob = async function (url, abortController = {}) {
  return await retry(async () => {
    abortController.signal?.throwIfAborted();
    const callback3Result = await getUrl(url, abortController);
    if (!callback3Result.ok)
      throw Error(`HTTP error! status: ${callback3Result.status}`);
    const blob = await callback3Result.blob();
    const fileReader = new FileReader();
    return new Promise((resolve, reject) => {
      fileReader.onload = function (event) {
        resolve(event.target.result);
      };
      fileReader.onerror = function (value2) {
        reject(value2);
      };
      fileReader.readAsDataURL(blob);
    });
  });
};
const downloadPresignedBlobOnce = dedupeInFlight(downloadPresignedBlob);
const fetchPresignedText = dedupeInFlight(async function (url) {
  return await retry(async () => {
    const callback3Result = await getUrl(url);
    if (!callback3Result.ok)
      throw Error(`HTTP error! status: ${callback3Result.status}`);
    return await callback3Result.text();
  });
});
const fetchPresignedBlob = dedupeInFlight(async function (url) {
  return await retry(async () => {
    const callback3Result = await getUrl(url);
    if (!callback3Result.ok)
      throw Error(`HTTP error! status: ${callback3Result.status}`);
    return await callback3Result.blob();
  });
});
const fetchResourceBlob = (url, abortController) =>
  abortController
    ? downloadPresignedBlob(url, abortController)
    : downloadPresignedBlobOnce(url);
export {
  fetchPresignedBlob,
  fetchPresignedText,
  handleUrlBlob,
  fetchResourceBlob,
  readCachedFileBlob,
};
