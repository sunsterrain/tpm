import { dedupePendingCall } from "./PendingCallDeduplication.jsx";
import { getAppStorage } from "../Storage.jsx";
let CLIENT_CACHE_PREFIX = "CLIENT_CACHE_",
  pendingCacheCalls = new Map(),
  getCachedValue = async (value2) => {
    let value3 = await getAppStorage().get(CLIENT_CACHE_PREFIX + value2);
    if (!value3) return null;
    let { expireAt, value } = value3;
    return !expireAt || expireAt < Date.now()
      ? (await getAppStorage().del(CLIENT_CACHE_PREFIX + value2), null)
      : value3;
  };
async function purgeExpiredClientCache() {
  let appStorage = getAppStorage(),
    filtered = (await appStorage.keys()).filter((item) =>
      item.startsWith(CLIENT_CACHE_PREFIX),
    );
  if (filtered.length === 0)
    return {
      deleted: 0,
      total: 0,
    };
  let value = await appStorage.getMany(filtered),
    now = Date.now(),
    items = [];
  for (let index = 0; index < filtered.length; index++) {
    let valueEntry = value[index];
    (valueEntry && valueEntry.expireAt && !(valueEntry.expireAt < now)) ||
      items.push(filtered[index]);
  }
  items.length > 0 && (await appStorage.delMany(items));
  return {
    deleted: items.length,
    total: filtered.length,
  };
}
let setCachedValue = async ({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  value,
}) => {
  let amount = Date.now() + 1e3 * expireInSeconds;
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
  fn: fn,
}) {
  if (!cacheKey) throw Error("cacheKey is required");
  if (cacheKey.length > 1e3)
    throw Error("cacheKey cannot be longer than 1000 characters");
  let cachedValue = await getCachedValue(cacheKey);
  return cachedValue
    ? cachedValue.value
    : await dedupePendingCall({
        pendingCalls: pendingCacheCalls,
        key: cacheKey,
        fn: async () => {
          let value = await fn();
          await setCachedValue({
            cacheKey,
            cacheGroup,
            expireInSeconds,
            value: value,
          });
          return value;
        },
      });
}
export { getOrCreateCachedValue, purgeExpiredClientCache, getCachedValue };
