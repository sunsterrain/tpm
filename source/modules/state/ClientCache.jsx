import { dedupePendingCall } from "./PendingCallDeduplication.jsx";
import { getAppStorage } from "../Storage.jsx";
const CLIENT_CACHE_PREFIX = "CLIENT_CACHE_";
const pendingCacheCalls = new Map();
const getCachedValue = async (blobCacheKey) => {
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
async function purgeExpiredClientCache() {
  const appStorage = getAppStorage();
  const filtered = (await appStorage.keys()).filter((appStorageKey) =>
    appStorageKey.startsWith(CLIENT_CACHE_PREFIX),
  );
  if (filtered.length === 0)
    return {
      deleted: 0,
      total: 0,
    };
  const cachedEntries = await appStorage.getMany(filtered);
  const now = Date.now();
  const items = [];
  for (let index = 0; index < filtered.length; index++) {
    const cachedEntry = cachedEntries[index];
    if (
      !(cachedEntry && cachedEntry.expireAt && !(cachedEntry.expireAt < now))
    ) {
      items.push(filtered[index]);
    }
  }
  if (items.length > 0) {
    await appStorage.delMany(items);
  }
  return {
    deleted: items.length,
    total: filtered.length,
  };
}
const setCachedValue = async ({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  value,
}) => {
  const expireAt = Date.now() + 1e3 * expireInSeconds;
  await getAppStorage().set(CLIENT_CACHE_PREFIX + cacheKey, {
    expireAt,
    value,
    cacheGroup,
  });
};
async function getOrCreateCachedValue({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  fn,
}) {
  if (!cacheKey) throw Error("cacheKey is required");
  if (cacheKey.length > 1e3)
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
export { getOrCreateCachedValue, purgeExpiredClientCache, getCachedValue };
