import { captureException } from "@sentry/browser";

interface KeyValueStore {
  get: (key: string) => Promise<any>;
  set: (key: string, storedValue: string) => Promise<void>;
  del: (key: string) => Promise<void>;
  getMany: (keys: string[]) => Promise<any[]>;
  setMany: (entries: Array<[string, any]>) => Promise<void>;
  delMany: (keys: string[]) => Promise<void>;
  entries: () => Promise<Array<[string, any]>>;
  keys: () => Promise<string[]>;
}

let database: KeyValueStore | null = null;
const noop = (...args: any[]) => {};
const parseJsonOrNull = (json: string | null) => {
  try {
    return JSON.parse(json!);
  } catch (error) {
    return null;
  }
};

const localStorageAdapter = {
  get: (key: string) => parseJsonOrNull(window.localStorage.getItem(key)),
  set: (key: string, storedValue: any) =>
    window.localStorage.setItem(key, JSON.stringify(storedValue)),
  del: (key: string) => window.localStorage.removeItem(key),
  getMany: (items: string[]) =>
    items.map((item) => parseJsonOrNull(window.localStorage.getItem(item))),
  setMany(items: Array<[string, any]>) {
    items.forEach(([key, storedValue]: [string, any]) =>
      window.localStorage.setItem(key, JSON.stringify(storedValue)),
    );
  },
  delMany(items: string[]) {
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

const openDatabase = async (): Promise<KeyValueStore> => {
  if (!database) {
    if (!("indexedDB" in window)) {
      console.warn("indexDB not supported, falling back to localStorage");
      database = localStorageAdapter as unknown as KeyValueStore;
      return database;
    }
    try {
      database = (await import("idb-keyval")) as KeyValueStore;
    } catch (error) {
      console.warn("Cannot import idb-keyval, falling back to localStorage", error);
      captureException(error, {
        extra: {
          source: "indexdb-error",
        },
      });
      database = localStorageAdapter as unknown as KeyValueStore;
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
        database = localStorageAdapter as unknown as KeyValueStore;
      } else {
        console.error("IndexedDB error:", error);
        throw error;
      }
    }
  }
  return database;
};

export const isUsingLocalStorageFallback = async () =>
  (await openDatabase()) === (localStorageAdapter as unknown);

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

const retryOnUnknownError = <Result>(operation: () => Promise<Result>) =>
  operation().catch((error) => {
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
      (error) => {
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
      (error) => {
        reportStorageError({
          error,
          keys,
        });
        throw error;
      },
    );
  },
  setMany: (entries: Array<[string, any]>) => {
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
