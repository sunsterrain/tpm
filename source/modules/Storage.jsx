import { captureException } from "@sentry/browser";
let value = null,
  callback = (...args) => {},
  callback2 = (json) => {
    try {
      return JSON.parse(json);
    } catch (error) {
      return null;
    }
  },
  options = {
    get: (value2) => callback2(window.localStorage.getItem(value2)),
    set: (value2, value3) =>
      window.localStorage.setItem(value2, JSON.stringify(value3)),
    del: (value2) => window.localStorage.removeItem(value2),
    getMany: (items) =>
      items.map((item) => callback2(window.localStorage.getItem(item))),
    setMany(items) {
      items.forEach(([value2, value3]) =>
        window.localStorage.setItem(value2, JSON.stringify(value3)),
      );
    },
    delMany(items) {
      items.forEach((item) => window.localStorage.removeItem(item));
    },
    entries() {
      let record = {
        ...window.localStorage,
      };
      return Object.keys(record).map((item) => [item, callback2(record[item])]);
    },
    keys: () => Object.keys(window.localStorage),
  },
  callback3 = async () => {
    if (!value) {
      if (!("indexedDB" in window)) {
        console.warn("indexDB not supported, falling back to localStorage");
        return (value = options);
      }
      try {
        value = await import("idb-keyval");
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
        return (value = options);
      }
      try {
        await value.set("test", "test");
        await value.del("test");
      } catch (error) {
        captureException(error, {
          extra: {
            source: "indexdb-error",
          },
        });
        if (error instanceof DOMException) {
          console.warn("IndexedDB not available, using localStorage", error);
          value = options;
        } else {
          console.error("IndexedDB error:", error);
          throw error;
        }
      }
    }
    return value;
  },
  isUsingLocalStorageFallback = async () => (await callback3()) === options,
  isIndexedDbAvailable = async () => {
    if (!("indexedDB" in window)) return false;
    try {
      let value2 = await import("idb-keyval");
      await value2.set("__tm_indexeddb_test__", "test");
      await value2.del("__tm_indexeddb_test__");
      return true;
    } catch (error) {
      error instanceof DOMException;
      return false;
    }
  },
  callback4 = (callback5) =>
    callback5().catch((error) => {
      if (
        error instanceof DOMException &&
        "UnknownError" === error.name &&
        error.message.includes("without an in-progress transaction")
      )
        return callback5();
      throw error;
    }),
  set = new Set(),
  handleErrorKeys = ({ error, keys }) => {
    let sliced = keys.join(",").slice(0, 200);
    if (!set.has(sliced)) {
      set.add(sliced);
      captureException(error, {
        tags: {
          storageKey: sliced,
        },
      });
    }
  };
const getAppStorage = () => ({
  set: (value2, value3) => {
    callback("set", value2, value3);
    return callback3().then((result) => result.set(value2, value3));
  },
  get: (value2) => {
    callback("get", value2);
    return callback4(() =>
      callback3().then((result) => result.get(value2)),
    ).catch((error) => {
      handleErrorKeys({
        error: error,
        keys: [value2],
      });
      throw error;
    });
  },
  del: (value2) => {
    callback("del", value2);
    return callback3().then((result) => result.del(value2));
  },
  getMany: (value2) => {
    callback("getMany", value2);
    return callback4(() =>
      callback3().then((result) => result.getMany(value2)),
    ).catch((error) => {
      handleErrorKeys({
        error: error,
        keys: value2,
      });
      throw error;
    });
  },
  setMany: (value2) => {
    callback("setMany", value2);
    return callback3().then((result) => result.setMany(value2));
  },
  delMany: (value2) => {
    callback("delMany", value2);
    return callback3().then((result) => result.delMany(value2));
  },
  entries: () => {
    callback("entries");
    console.warn("Usage of entries() is deprecated. Stop using this method.");
    return callback4(() => callback3().then((result) => result.entries()));
  },
  keys: () => {
    callback("keys");
    return callback4(() => callback3().then((result) => result.keys()));
  },
});
const getLocalStorage = () => window.localStorage;
export {
  getAppStorage,
  getLocalStorage,
  isUsingLocalStorageFallback,
  isIndexedDbAvailable,
};
