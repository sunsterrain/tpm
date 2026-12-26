import { captureException } from "@sentry/browser";

let database: any = null;
const noop = (...args: any[]) => {};
const parseJsonOrNull = (json: any) => {
  try {
    return JSON.parse(json);
  } catch (error) {
    return null;
  }
};

const localStorageAdapter = {
  get: (key: string) => parseJsonOrNull(window.localStorage.getItem(key)),
  set: (key: string, storedValue: any) =>
    window.localStorage.setItem(key, JSON.stringify(storedValue)),
  del: (key: string) => window.localStorage.removeItem(key),
  getMany: (items: any) =>
    items.map((item: any) => parseJsonOrNull(window.localStorage.getItem(item))),
  setMany(items: any) {
    items.forEach(([key, storedValue]: [string, any]) =>
      window.localStorage.setItem(key, JSON.stringify(storedValue)),
    );
  },
  delMany(items: any) {
    items.forEach((item: any) => window.localStorage.removeItem(item));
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
      database = localStorageAdapter;
      return database;
    }
    try {
      database = await import("idb-keyval");
    } catch (error) {
      console.warn("Cannot import idb-keyval, falling back to localStorage", error);
      captureException(error, {
        extra: {
          source: "indexdb-error",
        },
      });
      database = localStorageAdapter;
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
        database = localStorageAdapter;
      } else {
        console.error("IndexedDB error:", error);
        throw error;
      }
    }
  }
  return database;
};

export const isUsingLocalStorageFallback = async () =>
  (await openDatabase()) === localStorageAdapter;

export const isIndexedDbAvailable = async () => {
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

const retryOnUnknownError = (operation: any) =>
  operation().catch((error: any) => {
    if (
      error instanceof DOMException &&
      error.name === "UnknownError" &&
      error.message.includes("without an in-progress transaction")
    )
      return operation();
    throw error;
  });

const reportedErrorKeys = new Set();
const reportStorageError = ({ error, keys }: { error: any; keys: string[] }) => {
  const keyList = keys.join(",").slice(0, 200);
  if (!reportedErrorKeys.has(keyList)) {
    reportedErrorKeys.add(keyList);
    captureException(error, {
      tags: {
        storageKey: keyList,
      },
    });
  }
};

export const getAppStorage = () => ({
  set: (key: string, storedValue: any) => {
    noop("set", key, storedValue);
    return openDatabase().then((result) => result.set(key, storedValue));
  },
  get: (key: string) => {
    noop("get", key);
    return retryOnUnknownError(() => openDatabase().then((result) => result.get(key))).catch(
      (error: any) => {
        reportStorageError({
          error,
          keys: [key],
        });
        throw error;
      },
    );
  },
  del: (key: string) => {
    noop("del", key);
    return openDatabase().then((result) => result.del(key));
  },
  getMany: (keys: string[]) => {
    noop("getMany", keys);
    return retryOnUnknownError(() => openDatabase().then((result) => result.getMany(keys))).catch(
      (error: any) => {
        reportStorageError({
          error,
          keys,
        });
        throw error;
      },
    );
  },
  setMany: (entries: any) => {
    noop("setMany", entries);
    return openDatabase().then((result) => result.setMany(entries));
  },
  delMany: (keys: string[]) => {
    noop("delMany", keys);
    return openDatabase().then((result) => result.delMany(keys));
  },
  entries: () => {
    noop("entries");
    console.warn("Usage of entries() is deprecated. Stop using this method.");
    return retryOnUnknownError(() => openDatabase().then((result) => result.entries()));
  },
  keys: () => {
    noop("keys");
    return retryOnUnknownError(() => openDatabase().then((result) => result.keys()));
  },
});

export const getLocalStorage = () => window.localStorage;
