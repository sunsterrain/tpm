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
let n = {
    "Cache-Control": "no-cache",
  },
  i = false,
  o = (t) => {
    let uRL = new URL(t);
    uRL.searchParams.delete("presign_token");
    return "file-blob-" + uRL.toString();
  },
  handleUrlBlob = async ({ url, blob }) => {
    if (url && blob instanceof Blob)
      try {
        await handleCacheKeyCacheGroup2({
          cacheKey: o(url),
          cacheGroup: "file_blobs",
          expireInSeconds: 604800,
          fn: async () => blob,
        });
      } catch (error) {
        console.warn("Unable to cache uploaded file:", error);
      }
  },
  readCachedFileBlob = async (t) => {
    if (!t) return null;
    try {
      let r = await getCachedValue(o(t));
      return r?.value instanceof Blob ? r.value : null;
    } catch (error) {
      console.warn("Unable to read cached file:", error);
      return null;
    }
  },
  f = async (t, e) => {
    if ((!e.redirect || "follow" === e.redirect) && !i)
      try {
        let r,
          n = await fetch(
            ((r = new URL(t, window.location.href)).searchParams.set(
              "cors",
              "1",
            ),
            r.toString()),
            e,
          );
        if (!(n.redirected && !n.ok)) return n;
      } catch (error) {
        if ("AbortError" === error.name) throw error;
        i = true;
      }
    return fetch(t, {
      ...e,
      headers: n,
    });
  },
  l = async (t, e = {}) => {
    e.signal?.throwIfAborted();
    let i = await readCachedFileBlob(t);
    return (e.signal?.throwIfAborted(), i)
      ? new Response(i)
      : String(t).startsWith("data:")
        ? fetch(t, e)
        : ((t) => {
              try {
                return new URL(t, window.location.href).pathname.includes(
                  "/api/sync-v2/blobs/",
                );
              } catch {
                return false;
              }
            })(t)
          ? f(t, e)
          : fetchUrl(t, {
              ...e,
              headers: n,
            });
  },
  u = (t) => new Promise((e) => setTimeout(e, t)),
  h = async (t, e = 3, n = 2e3) => {
    for (let i = 0; i < e; i++)
      try {
        return await t();
      } catch (error) {
        if (
          "AbortError" === error.name ||
          error instanceof BlockedAddressError ||
          i === e - 1
        )
          throw error;
        let t = i * n;
        console.warn(`Attempt ${i + 1} failed, retrying in ${t}ms...`, error);
        await u(t);
      }
  },
  c = (t) => {
    let e = new Map();
    return async (...r) => {
      let n = JSON.stringify(r);
      if (e.has(n)) return e.get(n);
      let i = await t(...r);
      e.set(n, i);
      return i;
    };
  },
  p = async function (t, e = {}) {
    return await h(async () => {
      e.signal?.throwIfAborted();
      let r = await l(t, e);
      if (!r.ok) throw Error(`HTTP error! status: ${r.status}`);
      let n = await r.blob(),
        fileReader = new FileReader();
      return new Promise((t, e) => {
        fileReader.onload = function (e) {
          t(e.target.result);
        };
        fileReader.onerror = function (t) {
          e(t);
        };
        fileReader.readAsDataURL(n);
      });
    });
  },
  g = c(p),
  fetchPresignedText = c(async function (t) {
    return await h(async () => {
      let e = await l(t);
      if (!e.ok) throw Error(`HTTP error! status: ${e.status}`);
      return await e.text();
    });
  }),
  fetchPresignedBlob = c(async function (t) {
    return await h(async () => {
      let e = await l(t);
      if (!e.ok) throw Error(`HTTP error! status: ${e.status}`);
      return await e.blob();
    });
  });
const fetchResourceBlob = (t, e) => (e ? p(t, e) : g(t));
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
