import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
let StorageApi;
var SentryBrowser = SentryBrowserImport;
let r = null,
  n = (...t) => {},
  i = t => {
    try {
      return JSON.parse(t);
    } catch (error) {
      return null;
    }
  },
  o = {
    get: t => i(window.localStorage.getItem(t)),
    set: (t, e) => window.localStorage.setItem(t, JSON.stringify(e)),
    del: t => window.localStorage.removeItem(t),
    getMany: t => t.map(t => i(window.localStorage.getItem(t))),
    setMany(t) {
      t.forEach(([t, e]) => window.localStorage.setItem(t, JSON.stringify(e)));
    },
    delMany(t) {
      t.forEach(t => window.localStorage.removeItem(t));
    },
    entries() {
      let t = {
        ...window.localStorage
      };
      return Object.keys(t).map(e => [e, i(t[e])]);
    },
    keys: () => Object.keys(window.localStorage)
  },
  a = async () => {
    if (!r) {
      if (!("indexedDB" in window)) return console.warn("indexDB not supported, falling back to localStorage"), r = o;
      try {
        r = await import("idb-keyval");
      } catch (error) {
        return console.warn("Cannot import idb-keyval, falling back to localStorage", error), SentryBrowser.y(error, {
          extra: {
            source: "indexdb-error"
          }
        }), r = o;
      }
      try {
        await r.set("test", "test"), await r.del("test");
      } catch (error) {
        if (SentryBrowser.y(error, {
          extra: {
            source: "indexdb-error"
          }
        }), error instanceof DOMException) console.warn("IndexedDB not available, using localStorage", error), r = o;else throw console.error("IndexedDB error:", error), error;
      }
    }
    return r;
  },
  s = async () => (await a()) === o,
  f = async () => {
    if (!("indexedDB" in window)) return false;
    try {
      let e = await import("idb-keyval");
      return await e.set("__tm_indexeddb_test__", "test"), await e.del("__tm_indexeddb_test__"), true;
    } catch (error) {
      return error instanceof DOMException, false;
    }
  },
  l = t => t().catch(e => {
    if (e instanceof DOMException && "UnknownError" === e.name && e.message.includes("without an in-progress transaction")) return t();
    throw e;
  }),
  u = new Set(),
  handleErrorKeys = ({
    error,
    keys
  }) => {
    let n = keys.join(",").slice(0, 200);
    u.has(n) || (u.add(n), SentryBrowser.y(error, {
      tags: {
        storageKey: n
      }
    }));
  };
StorageApi = {
  y: f,
  T: () => ({
    set: (t, e) => (n("set", t, e), a().then(r => r.set(t, e))),
    get: t => (n("get", t), l(() => a().then(e => e.get(t))).catch(e => {
      throw handleErrorKeys({
        error: e,
        keys: [t]
      }), e;
    })),
    del: t => (n("del", t), a().then(e => e.del(t))),
    getMany: t => (n("getMany", t), l(() => a().then(e => e.getMany(t))).catch(e => {
      throw handleErrorKeys({
        error: e,
        keys: t
      }), e;
    })),
    setMany: t => (n("setMany", t), a().then(e => e.setMany(t))),
    delMany: t => (n("delMany", t), a().then(e => e.delMany(t))),
    entries: () => (n("entries"), console.warn("Usage of entries() is deprecated. Stop using this method."), l(() => a().then(t => t.entries()))),
    keys: () => (n("keys"), l(() => a().then(t => t.keys())))
  }),
  o: () => window.localStorage,
  a: s
};
export { StorageApi };
