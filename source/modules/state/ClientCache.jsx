import { PendingCallDeduplication } from "./PendingCallDeduplication.jsx";
import { getAppStorage } from "../Storage.jsx";
let text = "CLIENT_CACHE_",
  map = new Map(),
  getCachedValue = async (value2) => {
    let value3 = await getAppStorage().get(text + value2);
    if (!value3) return null;
    let { expireAt, value } = value3;
    return !expireAt || expireAt < Date.now()
      ? (await getAppStorage().del(text + value2), null)
      : value3;
  };
async function purgeExpiredClientCache() {
  let appStorage = getAppStorage(),
    filtered = (await appStorage.keys()).filter((item) =>
      item.startsWith(text),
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
let handleCacheKeyCacheGroup = async ({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  value,
}) => {
  let amount = Date.now() + 1e3 * expireInSeconds;
  await getAppStorage().set(text + cacheKey, {
    expireAt: amount,
    value,
    cacheGroup,
  });
};
async function handleCacheKeyCacheGroup2({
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
    : await PendingCallDeduplication({
        pendingCalls: map,
        key: cacheKey,
        fn: async () => {
          let value = await fn();
          await handleCacheKeyCacheGroup({
            cacheKey,
            cacheGroup,
            expireInSeconds,
            value: value,
          });
          return value;
        },
      });
}
export { handleCacheKeyCacheGroup2, purgeExpiredClientCache, getCachedValue };
