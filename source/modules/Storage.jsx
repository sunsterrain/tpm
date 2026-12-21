import { captureException } from "@sentry/browser";
let r = null,
  n = (...t) => {},
  i = (t) => {
    try {
      return JSON.parse(t);
    } catch (error) {
      return null;
    }
  },
  o = {
    get: (t) => i(window.localStorage.getItem(t)),
    set: (t, e) => window.localStorage.setItem(t, JSON.stringify(e)),
    del: (t) => window.localStorage.removeItem(t),
    getMany: (t) => t.map((t) => i(window.localStorage.getItem(t))),
    setMany(t) {
      t.forEach(([t, e]) => window.localStorage.setItem(t, JSON.stringify(e)));
    },
    delMany(t) {
      t.forEach((t) => window.localStorage.removeItem(t));
    },
    entries() {
      let t = {
        ...window.localStorage,
      };
      return Object.keys(t).map((e) => [e, i(t[e])]);
    },
    keys: () => Object.keys(window.localStorage),
  },
  a = async () => {
    if (!r) {
      if (!("indexedDB" in window)) {
        console.warn("indexDB not supported, falling back to localStorage");
        return (r = o);
      }
      try {
        r = await import("idb-keyval");
      } catch (error) {
        console.warn(
          "Cannot import idb-keyval, falling back to localStorage",
          error,
        );
        captureException(error, {
          extra: {
            source: "indexdb-error",
          },
        });
        return (r = o);
      }
      try {
        await r.set("test", "test");
        await r.del("test");
      } catch (error) {
        captureException(error, {
          extra: {
            source: "indexdb-error",
          },
        });
        if (error instanceof DOMException) {
          console.warn("IndexedDB not available, using localStorage", error);
          r = o;
        } else {
          console.error("IndexedDB error:", error);
          throw error;
        }
      }
    }
    return r;
  },
  isUsingLocalStorageFallback = async () => (await a()) === o,
  isIndexedDbAvailable = async () => {
    if (!("indexedDB" in window)) return false;
    try {
      let e = await import("idb-keyval");
      await e.set("__tm_indexeddb_test__", "test");
      await e.del("__tm_indexeddb_test__");
      return true;
    } catch (error) {
      error instanceof DOMException;
      return false;
    }
  },
  l = (t) =>
    t().catch((e) => {
      if (
        e instanceof DOMException &&
        "UnknownError" === e.name &&
        e.message.includes("without an in-progress transaction")
      )
        return t();
      throw e;
    }),
  u = new Set(),
  handleErrorKeys = ({ error, keys }) => {
    let n = keys.join(",").slice(0, 200);
    if (!u.has(n)) {
      u.add(n);
      captureException(error, {
        tags: {
          storageKey: n,
        },
      });
    }
  };
const getAppStorage = () => ({
  set: (t, e) => {
    n("set", t, e);
    return a().then((r) => r.set(t, e));
  },
  get: (t) => {
    n("get", t);
    return l(() => a().then((e) => e.get(t))).catch((e) => {
      handleErrorKeys({
        error: e,
        keys: [t],
      });
      throw e;
    });
  },
  del: (t) => {
    n("del", t);
    return a().then((e) => e.del(t));
  },
  getMany: (t) => {
    n("getMany", t);
    return l(() => a().then((e) => e.getMany(t))).catch((e) => {
      handleErrorKeys({
        error: e,
        keys: t,
      });
      throw e;
    });
  },
  setMany: (t) => {
    n("setMany", t);
    return a().then((e) => e.setMany(t));
  },
  delMany: (t) => {
    n("delMany", t);
    return a().then((e) => e.delMany(t));
  },
  entries: () => {
    n("entries");
    console.warn("Usage of entries() is deprecated. Stop using this method.");
    return l(() => a().then((t) => t.entries()));
  },
  keys: () => {
    n("keys");
    return l(() => a().then((t) => t.keys()));
  },
});
const getLocalStorage = () => window.localStorage;
export {
  getAppStorage,
  getLocalStorage,
  isUsingLocalStorageFallback,
  isIndexedDbAvailable,
};
