import { dedupePendingCall } from "./PendingCallDeduplication.jsx";
import { getAppStorage } from "../Storage.jsx";
const CLIENT_CACHE_PREFIX = "CLIENT_CACHE_";
const pendingCacheCalls = new Map();
const getCachedValue = async (blobCacheKey) => {
  const value3 = await getAppStorage().get(CLIENT_CACHE_PREFIX + blobCacheKey);
  if (!value3) return null;
  const { expireAt, value } = value3;
  return !expireAt || expireAt < Date.now()
    ? (await getAppStorage().del(CLIENT_CACHE_PREFIX + blobCacheKey), null)
    : value3;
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
  const value = await appStorage.getMany(filtered);
  const now = Date.now();
  const items = [];
  for (let index = 0; index < filtered.length; index++) {
    const valueEntry = value[index];
    if (!(valueEntry && valueEntry.expireAt && !(valueEntry.expireAt < now))) {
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
  const amount = Date.now() + 1e3 * expireInSeconds;
  await getAppStorage().set(CLIENT_CACHE_PREFIX + cacheKey, {
    expireAt: amount,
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
          const value = await fn();
          await setCachedValue({
            cacheKey,
            cacheGroup,
            expireInSeconds,
            value,
          });
          return value;
        },
      });
}
export { getOrCreateCachedValue, purgeExpiredClientCache, getCachedValue };
