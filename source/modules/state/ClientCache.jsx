import { PendingCallDeduplication } from "./PendingCallDeduplication.jsx";
import { getAppStorage } from "../Storage.jsx";
let n = "CLIENT_CACHE_",
  i = new Map(),
  getCachedValue = async (t) => {
    let e = await getAppStorage().get(n + t);
    if (!e) return null;
    let { expireAt, value } = e;
    return !expireAt || expireAt < Date.now()
      ? (await getAppStorage().del(n + t), null)
      : e;
  };
async function purgeExpiredClientCache() {
  let t = getAppStorage(),
    e = (await t.keys()).filter((t) => t.startsWith(n));
  if (0 === e.length)
    return {
      deleted: 0,
      total: 0,
    };
  let i = await t.getMany(e),
    o = Date.now(),
    a = [];
  for (let t = 0; t < e.length; t++) {
    let r = i[t];
    (r && r.expireAt && !(r.expireAt < o)) || a.push(e[t]);
  }
  a.length > 0 && (await t.delMany(a));
  return {
    deleted: a.length,
    total: e.length,
  };
}
let handleCacheKeyCacheGroup = async ({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  value,
}) => {
  let a = Date.now() + 1e3 * expireInSeconds;
  await getAppStorage().set(n + cacheKey, {
    expireAt: a,
    value,
    cacheGroup,
  });
};
async function handleCacheKeyCacheGroup2({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  fn: a,
}) {
  if (!cacheKey) throw Error("cacheKey is required");
  if (cacheKey.length > 1e3)
    throw Error("cacheKey cannot be longer than 1000 characters");
  let l = await getCachedValue(cacheKey);
  return l
    ? l.value
    : await PendingCallDeduplication({
        pendingCalls: i,
        key: cacheKey,
        fn: async () => {
          let e = await a();
          await handleCacheKeyCacheGroup({
            cacheKey,
            cacheGroup,
            expireInSeconds,
            value: e,
          });
          return e;
        },
      });
}
export { handleCacheKeyCacheGroup2, purgeExpiredClientCache, getCachedValue };
