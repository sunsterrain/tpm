let UuidUtilitiesSection2;
let UuidUtilitiesSection1;
let UuidUtilitiesApi;
let e = new Uint8Array(16),
  r =
    /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;
function isUuid(t) {
  return "string" == typeof t && r.test(t);
}
UuidUtilitiesSection2 = {
  f: isUuid,
};
let n = [];
for (let t = 0; t < 256; ++t) n.push((t + 256).toString(16).slice(1));
function i(t, e = 0) {
  return (
    n[t[e + 0]] +
    n[t[e + 1]] +
    n[t[e + 2]] +
    n[t[e + 3]] +
    "-" +
    n[t[e + 4]] +
    n[t[e + 5]] +
    "-" +
    n[t[e + 6]] +
    n[t[e + 7]] +
    "-" +
    n[t[e + 8]] +
    n[t[e + 9]] +
    "-" +
    n[t[e + 10]] +
    n[t[e + 11]] +
    n[t[e + 12]] +
    n[t[e + 13]] +
    n[t[e + 14]] +
    n[t[e + 15]]
  ).toLowerCase();
}
UuidUtilitiesSection1 = {
  f: i,
};
function uuidv4(t, r, n) {
  return r || t || !crypto.randomUUID
    ? (function (t, r, n) {
        let o = (t = t || {}).random ?? t.rng?.() ?? crypto.getRandomValues(e);
        if (o.length < 16) throw Error("Random bytes length must be >= 16");
        o[6] = (15 & o[6]) | 64;
        o[8] = (63 & o[8]) | 128;
        if (r) {
          if ((n = n || 0) < 0 || n + 16 > r.length)
            throw RangeError(
              `UUID byte range ${n}:${n + 15} is out of buffer bounds`,
            );
          for (let t = 0; t < 16; ++t) r[n + t] = o[t];
          return r;
        }
        return i(o);
      })(t, r, n)
    : crypto.randomUUID();
}
UuidUtilitiesApi = {
  f: uuidv4,
};
export { UuidUtilitiesApi, UuidUtilitiesSection1, UuidUtilitiesSection2 };
export { uuidv4 };
