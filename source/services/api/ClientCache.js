import { dedupePendingCall } from "./dedupePendingCall.js";
import { getAppStorage } from "../storage/Storage.js";

const CLIENT_CACHE_PREFIX = "CLIENT_CACHE_";
const pendingCacheCalls = new Map();
export const getCachedValue = async (blobCacheKey) => {
  const cachedEntry = await getAppStorage().get(
    CLIENT_CACHE_PREFIX + blobCacheKey,
  );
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
  const cacheKeys = (await appStorage.keys()).filter((appStorageKey) =>
    appStorageKey.startsWith(CLIENT_CACHE_PREFIX),
  );
  if (cacheKeys.length === 0)
    return {
      deleted: 0,
      total: 0,
    };
  const cachedEntries = await appStorage.getMany(cacheKeys);
  const now = Date.now();
  const items = [];
  for (let index = 0; index < cacheKeys.length; index++) {
    const cachedEntry = cachedEntries[index];
    if (
      !(cachedEntry && cachedEntry.expireAt && !(cachedEntry.expireAt < now))
    ) {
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
}) => {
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
}) {
  if (!cacheKey) throw Error("cacheKey is required");
  if (cacheKey.length > 1000)
    throw Error("cacheKey cannot be longer than 1000 characters");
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
