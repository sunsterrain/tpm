import { captureException } from "@sentry/browser";
let database = null;
const noop = (...args) => {};
const parseJsonOrNull = (json) => {
  try {
    return JSON.parse(json);
  } catch (error) {
    return null;
  }
};
const options = {
  get: (value2) => parseJsonOrNull(window.localStorage.getItem(value2)),
  set: (value2, value3) =>
    window.localStorage.setItem(value2, JSON.stringify(value3)),
  del: (value2) => window.localStorage.removeItem(value2),
  getMany: (items) =>
    items.map((item) => parseJsonOrNull(window.localStorage.getItem(item))),
  setMany(items) {
    items.forEach(([value2, value3]) =>
      window.localStorage.setItem(value2, JSON.stringify(value3)),
    );
  },
  delMany(items) {
    items.forEach((item) => window.localStorage.removeItem(item));
  },
  entries() {
    const record = {
      ...window.localStorage,
    };
    return Object.keys(record).map((item) => [
      item,
      parseJsonOrNull(record[item]),
    ]);
  },
  keys: () => Object.keys(window.localStorage),
};
const openDatabase = async () => {
  if (!database) {
    if (!("indexedDB" in window)) {
      console.warn("indexDB not supported, falling back to localStorage");
      database = options;
      return database;
    }
    try {
      database = await import("idb-keyval");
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
      database = options;
      return database;
    }
    try {
      await database.set("test", "test");
      await database.del("test");
    } catch (error) {
      captureException(error, {
        extra: {
          source: "indexdb-error",
        },
      });
      if (error instanceof DOMException) {
        console.warn("IndexedDB not available, using localStorage", error);
        database = options;
      } else {
        console.error("IndexedDB error:", error);
        throw error;
      }
    }
  }
  return database;
};
const isUsingLocalStorageFallback = async () =>
  (await openDatabase()) === options;
const isIndexedDbAvailable = async () => {
  if (!("indexedDB" in window)) return false;
  try {
    const value2 = await import("idb-keyval");
    await value2.set("__tm_indexeddb_test__", "test");
    await value2.del("__tm_indexeddb_test__");
    return true;
  } catch (error) {
    error instanceof DOMException;
    return false;
  }
};
const retryOnUnknownError = (callback5) =>
  callback5().catch((error) => {
    if (
      error instanceof DOMException &&
      error.name === "UnknownError" &&
      error.message.includes("without an in-progress transaction")
    )
      return callback5();
    throw error;
  });
const set = new Set();
const handleErrorKeys = ({ error, keys }) => {
  const sliced = keys.join(",").slice(0, 200);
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
    noop("set", value2, value3);
    return openDatabase().then((result) => result.set(value2, value3));
  },
  get: (value2) => {
    noop("get", value2);
    return retryOnUnknownError(() =>
      openDatabase().then((result) => result.get(value2)),
    ).catch((error) => {
      handleErrorKeys({
        error,
        keys: [value2],
      });
      throw error;
    });
  },
  del: (value2) => {
    noop("del", value2);
    return openDatabase().then((result) => result.del(value2));
  },
  getMany: (keys) => {
    noop("getMany", keys);
    return retryOnUnknownError(() =>
      openDatabase().then((result) => result.getMany(keys)),
    ).catch((error) => {
      handleErrorKeys({
        error,
        keys,
      });
      throw error;
    });
  },
  setMany: (value2) => {
    noop("setMany", value2);
    return openDatabase().then((result) => result.setMany(value2));
  },
  delMany: (value2) => {
    noop("delMany", value2);
    return openDatabase().then((result) => result.delMany(value2));
  },
  entries: () => {
    noop("entries");
    console.warn("Usage of entries() is deprecated. Stop using this method.");
    return retryOnUnknownError(() =>
      openDatabase().then((result) => result.entries()),
    );
  },
  keys: () => {
    noop("keys");
    return retryOnUnknownError(() =>
      openDatabase().then((result) => result.keys()),
    );
  },
});
const getLocalStorage = () => window.localStorage;
export {
  getAppStorage,
  getLocalStorage,
  isUsingLocalStorageFallback,
  isIndexedDbAvailable,
};
