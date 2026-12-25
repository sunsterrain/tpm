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
  get: (key) => parseJsonOrNull(window.localStorage.getItem(key)),
  set: (key, storedValue) =>
    window.localStorage.setItem(key, JSON.stringify(storedValue)),
  del: (key) => window.localStorage.removeItem(key),
  getMany: (items) =>
    items.map((item) => parseJsonOrNull(window.localStorage.getItem(item))),
  setMany(items) {
    items.forEach(([key, storedValue]) =>
      window.localStorage.setItem(key, JSON.stringify(storedValue)),
    );
  },
  delMany(items) {
    items.forEach((item) => window.localStorage.removeItem(item));
  },
  entries() {
    const storageSnapshot = {
      ...window.localStorage,
    };
    return Object.keys(storageSnapshot).map((item) => [
      item,
      parseJsonOrNull(storageSnapshot[item]),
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
    const idbKeyval = await import("idb-keyval");
    await idbKeyval.set("__tm_indexeddb_test__", "test");
    await idbKeyval.del("__tm_indexeddb_test__");
    return true;
  } catch (error) {
    error instanceof DOMException;
    return false;
  }
};
const retryOnUnknownError = (operation) =>
  operation().catch((error) => {
    if (
      error instanceof DOMException &&
      error.name === "UnknownError" &&
      error.message.includes("without an in-progress transaction")
    )
      return operation();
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
  set: (key, storedValue) => {
    noop("set", key, storedValue);
    return openDatabase().then((result) => result.set(key, storedValue));
  },
  get: (key) => {
    noop("get", key);
    return retryOnUnknownError(() =>
      openDatabase().then((result) => result.get(key)),
    ).catch((error) => {
      handleErrorKeys({
        error,
        keys: [key],
      });
      throw error;
    });
  },
  del: (key) => {
    noop("del", key);
    return openDatabase().then((result) => result.del(key));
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
  setMany: (entries) => {
    noop("setMany", entries);
    return openDatabase().then((result) => result.setMany(entries));
  },
  delMany: (keys) => {
    noop("delMany", keys);
    return openDatabase().then((result) => result.delMany(keys));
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
