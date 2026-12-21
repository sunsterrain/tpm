import * as ProcessPackage from "process";
const ProcessImport = ProcessPackage;
import { ClientCacheApi as ClientCacheApiImport } from "../state/ClientCache.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
let PresignedResourceFetchApi;
ProcessImport;
var ClientCacheApi = ClientCacheApiImport,
  PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
let n = {
    "Cache-Control": "no-cache"
  },
  i = false,
  o = t => {
    let uRL = new URL(t);
    return uRL.searchParams.delete("presign_token"), "file-blob-" + uRL.toString();
  },
  handleUrlBlob = async ({
    url,
    blob
  }) => {
    if (url && blob instanceof Blob) try {
      await (0, ClientCacheApi.U)({
        cacheKey: o(url),
        cacheGroup: "file_blobs",
        expireInSeconds: 604800,
        fn: async () => blob
      });
    } catch (error) {
      console.warn("Unable to cache uploaded file:", error);
    }
  },
  s = async t => {
    if (!t) return null;
    try {
      let r = await (0, ClientCacheApi.m)(o(t));
      return r?.value instanceof Blob ? r.value : null;
    } catch (error) {
      return console.warn("Unable to read cached file:", error), null;
    }
  },
  f = async (t, e) => {
    if ((!e.redirect || "follow" === e.redirect) && !i) try {
      let r,
        n = await fetch(((r = new URL(t, window.location.href)).searchParams.set("cors", "1"), r.toString()), e);
      if (!(n.redirected && !n.ok)) return n;
    } catch (error) {
      if ("AbortError" === error.name) throw error;
      i = true;
    }
    return fetch(t, {
      ...e,
      headers: n
    });
  },
  l = async (t, e = {}) => {
    e.signal?.throwIfAborted();
    let i = await s(t);
    return (e.signal?.throwIfAborted(), i) ? new Response(i) : String(t).startsWith("data:") ? fetch(t, e) : (t => {
      try {
        return new URL(t, window.location.href).pathname.includes("/api/sync-v2/blobs/");
      } catch {
        return false;
      }
    })(t) ? f(t, e) : (0, PublicNetworkAddressValidationApi.C)(t, {
      ...e,
      headers: n
    });
  },
  u = t => new Promise(e => setTimeout(e, t)),
  h = async (t, e = 3, n = 2e3) => {
    for (let i = 0; i < e; i++) try {
      return await t();
    } catch (error) {
      if ("AbortError" === error.name || error instanceof PublicNetworkAddressValidationApi.A || i === e - 1) throw error;
      let t = i * n;
      console.warn(`Attempt ${i + 1} failed, retrying in ${t}ms...`, error), await u(t);
    }
  },
  c = t => {
    let e = new Map();
    return async (...r) => {
      let n = JSON.stringify(r);
      if (e.has(n)) return e.get(n);
      let i = await t(...r);
      return e.set(n, i), i;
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
        }, fileReader.onerror = function (t) {
          e(t);
        }, fileReader.readAsDataURL(n);
      });
    });
  },
  g = c(p),
  y = c(async function (t) {
    return await h(async () => {
      let e = await l(t);
      if (!e.ok) throw Error(`HTTP error! status: ${e.status}`);
      return await e.text();
    });
  }),
  d = c(async function (t) {
    return await h(async () => {
      let e = await l(t);
      if (!e.ok) throw Error(`HTTP error! status: ${e.status}`);
      return await e.blob();
    });
  });
PresignedResourceFetchApi = {
  J: handleUrlBlob,
  D: (t, e) => e ? p(t, e) : g(t),
  p: d,
  E: y,
  U: s
};
export { PresignedResourceFetchApi };
