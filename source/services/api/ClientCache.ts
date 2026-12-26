import { dedupePendingCall } from "./dedupePendingCall.ts";
import { getAppStorage } from "../storage/Storage.ts";

interface CacheEntry {
  /** Milliseconds since 1970. */
  expireAt: number;
  value: any;
  cacheGroup?: string;
}

interface CacheOptions {
  cacheKey: string;
  cacheGroup?: string;
  expireInSeconds: number;
}

const CLIENT_CACHE_PREFIX = "CLIENT_CACHE_";
const pendingCacheCalls = new Map<string, Promise<any>>();
export const getCachedValue = async (blobCacheKey: string): Promise<CacheEntry | null> => {
  const cachedEntry = await getAppStorage().get(CLIENT_CACHE_PREFIX + blobCacheKey);
  if (!cachedEntry) return null;
  const { expireAt, value: cachedValue } = cachedEntry;
  if (!expireAt || expireAt < Date.now()) {
    await getAppStorage().del(CLIENT_CACHE_PREFIX + blobCacheKey);
    return null;
  }
  return cachedEntry;
};

export async function purgeExpiredClientCache() {
  const appStorage = getAppStorage();
  const cacheKeys = (await appStorage.keys()).filter((appStorageKey: string) =>
    appStorageKey.startsWith(CLIENT_CACHE_PREFIX),
  );
  if (cacheKeys.length === 0)
    return {
      deleted: 0,
      total: 0,
    };
  const cachedEntries = await appStorage.getMany(cacheKeys);
  const now = Date.now();
  const items: string[] = [];
  for (let index = 0; index < cacheKeys.length; index++) {
    const cachedEntry = cachedEntries[index];
    if (!(cachedEntry && cachedEntry.expireAt && !(cachedEntry.expireAt < now))) {
      items.push(cacheKeys[index]);
    }
  }
  if (items.length > 0) {
    await appStorage.delMany(items);
  }
  return {
    deleted: items.length,
    total: cacheKeys.length,
  };
}

const setCachedValue = async ({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  value,
}: CacheOptions & { value: unknown }) => {
  const expireAt = Date.now() + 1000 * expireInSeconds;
  await getAppStorage().set(CLIENT_CACHE_PREFIX + cacheKey, {
    expireAt,
    value,
    cacheGroup,
  });
};

export async function getOrCreateCachedValue({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  fn,
}: CacheOptions & { fn: () => unknown }): Promise<any> {
  if (!cacheKey) throw Error("cacheKey is required");
  if (cacheKey.length > 1000) throw Error("cacheKey cannot be longer than 1000 characters");
  const cachedValue = await getCachedValue(cacheKey);
  return cachedValue
    ? cachedValue.value
    : await dedupePendingCall({
        pendingCalls: pendingCacheCalls,
        key: cacheKey,
        fn: async () => {
          const freshValue = await fn();
          await setCachedValue({
            cacheKey,
            cacheGroup,
            expireInSeconds,
            value: freshValue,
          });
          return freshValue;
        },
      });
}
