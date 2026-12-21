import * as ProcessImport from "process";
import {
  handleCacheKeyCacheGroup2,
  getCachedValue,
} from "../state/ClientCache.jsx";
import {
  fetchUrl,
  BlockedAddressError,
} from "../state/PublicNetworkAddressValidation.jsx";
let PresignedResourceFetchApi;
ProcessImport;
let options = {
    "Cache-Control": "no-cache",
  },
  flag = false,
  callback = (url) => {
    let uRL = new URL(url);
    uRL.searchParams.delete("presign_token");
    return "file-blob-" + uRL.toString();
  },
  handleUrlBlob = async ({ url, blob }) => {
    if (url && blob instanceof Blob)
      try {
        await handleCacheKeyCacheGroup2({
          cacheKey: callback(url),
          cacheGroup: "file_blobs",
          expireInSeconds: 604800,
          fn: async () => blob,
        });
      } catch (error) {
        console.warn("Unable to cache uploaded file:", error);
      }
  },
  readCachedFileBlob = async (url) => {
    if (!url) return null;
    try {
      let cachedValue = await getCachedValue(callback(url));
      return cachedValue?.value instanceof Blob ? cachedValue.value : null;
    } catch (error) {
      console.warn("Unable to read cached file:", error);
      return null;
    }
  },
  callback2 = async (url, value) => {
    if ((!value.redirect || "follow" === value.redirect) && !flag)
      try {
        let value2,
          response = await fetch(
            ((value2 = new URL(url, window.location.href)).searchParams.set(
              "cors",
              "1",
            ),
            value2.toString()),
            value,
          );
        if (!(response.redirected && !response.ok)) return response;
      } catch (error) {
        if ("AbortError" === error.name) throw error;
        flag = true;
      }
    return fetch(url, {
      ...value,
      headers: options,
    });
  },
  callback3 = async (url, value = {}) => {
    value.signal?.throwIfAborted();
    let cachedFileBlob = await readCachedFileBlob(url);
    return (value.signal?.throwIfAborted(), cachedFileBlob)
      ? new Response(cachedFileBlob)
      : String(url).startsWith("data:")
        ? fetch(url, value)
        : ((url2) => {
              try {
                return new URL(url2, window.location.href).pathname.includes(
                  "/api/sync-v2/blobs/",
                );
              } catch {
                return false;
              }
            })(url)
          ? callback2(url, value)
          : fetchUrl(url, {
              ...value,
              headers: options,
            });
  },
  callback4 = (value) => new Promise((resolve) => setTimeout(resolve, value)),
  callback5 = async (callback6, value = 3, value2 = 2e3) => {
    for (let index = 0; index < value; index++)
      try {
        return await callback6();
      } catch (error) {
        if (
          "AbortError" === error.name ||
          error instanceof BlockedAddressError ||
          index === value - 1
        )
          throw error;
        let value3 = index * value2;
        console.warn(
          `Attempt ${index + 1} failed, retrying in ${value3}ms...`,
          error,
        );
        await callback4(value3);
      }
  },
  callback7 = (callback6) => {
    let map = new Map();
    return async (...args) => {
      let json = JSON.stringify(args);
      if (map.has(json)) return map.get(json);
      let callback6Result = await callback6(...args);
      map.set(json, callback6Result);
      return callback6Result;
    };
  },
  callback62 = async function (url, value = {}) {
    return await callback5(async () => {
      value.signal?.throwIfAborted();
      let callback3Result = await callback3(url, value);
      if (!callback3Result.ok)
        throw Error(`HTTP error! status: ${callback3Result.status}`);
      let blob = await callback3Result.blob(),
        fileReader = new FileReader();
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
  },
  callback8 = callback7(callback62),
  fetchPresignedText = callback7(async function (url) {
    return await callback5(async () => {
      let callback3Result = await callback3(url);
      if (!callback3Result.ok)
        throw Error(`HTTP error! status: ${callback3Result.status}`);
      return await callback3Result.text();
    });
  }),
  fetchPresignedBlob = callback7(async function (url) {
    return await callback5(async () => {
      let callback3Result = await callback3(url);
      if (!callback3Result.ok)
        throw Error(`HTTP error! status: ${callback3Result.status}`);
      return await callback3Result.blob();
    });
  });
const fetchResourceBlob = (url, value) =>
  value ? callback62(url, value) : callback8(url);
PresignedResourceFetchApi = {
  J: handleUrlBlob,
  D: fetchResourceBlob,
  p: fetchPresignedBlob,
  E: fetchPresignedText,
  U: readCachedFileBlob,
};
export { PresignedResourceFetchApi };
export {
  fetchPresignedBlob,
  fetchPresignedText,
  handleUrlBlob,
  fetchResourceBlob,
  readCachedFileBlob,
};
