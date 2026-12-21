import { PendingCallDeduplicationApi as PendingCallDeduplicationApiImport } from "./PendingCallDeduplication.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
let ClientCacheApi;
var PendingCallDeduplicationApi = PendingCallDeduplicationApiImport,
  StorageApi = StorageApiImport;
let n = "CLIENT_CACHE_",
  i = new Map(),
  o = async t => {
    let e = await (0, StorageApi.T)().get(n + t);
    if (!e) return null;
    let {
      expireAt,
      value
    } = e;
    return !expireAt || expireAt < Date.now() ? (await (0, StorageApi.T)().del(n + t), null) : e;
  };
async function a() {
  let t = (0, StorageApi.T)(),
    e = (await t.keys()).filter(t => t.startsWith(n));
  if (0 === e.length) return {
    deleted: 0,
    total: 0
  };
  let i = await t.getMany(e),
    o = Date.now(),
    a = [];
  for (let t = 0; t < e.length; t++) {
    let r = i[t];
    r && r.expireAt && !(r.expireAt < o) || a.push(e[t]);
  }
  return a.length > 0 && (await t.delMany(a)), {
    deleted: a.length,
    total: e.length
  };
}
let handleCacheKeyCacheGroup = async ({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  value
}) => {
  let a = Date.now() + 1e3 * expireInSeconds;
  await (0, StorageApi.T)().set(n + cacheKey, {
    expireAt: a,
    value,
    cacheGroup
  });
};
async function handleCacheKeyCacheGroup2({
  cacheKey,
  cacheGroup,
  expireInSeconds,
  fn: a
}) {
  if (!cacheKey) throw Error("cacheKey is required");
  if (cacheKey.length > 1e3) throw Error("cacheKey cannot be longer than 1000 characters");
  let l = await o(cacheKey);
  return l ? l.value : await (0, PendingCallDeduplicationApi.f)({
    pendingCalls: i,
    key: cacheKey,
    fn: async () => {
      let e = await a();
      return await handleCacheKeyCacheGroup({
        cacheKey,
        cacheGroup,
        expireInSeconds,
        value: e
      }), e;
    }
  });
}
ClientCacheApi = {
  K: a,
  m: o,
  U: handleCacheKeyCacheGroup2
};
export { ClientCacheApi };
