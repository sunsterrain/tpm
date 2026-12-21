import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./SharedEnvironment.jsx";
let PublicNetworkAddressValidationApi;
let e = {};
SharedEnvironmentApiImport;
let r = ([t, e, r]) =>
    0 === t ||
    10 === t ||
    127 === t ||
    (100 === t && e >= 64 && e <= 127) ||
    (169 === t && 254 === e) ||
    (172 === t && e >= 16 && e <= 31) ||
    (192 === t && 0 === e && (0 === r || 2 === r)) ||
    (192 === t && 168 === e) ||
    (198 === t && (18 === e || 19 === e)) ||
    t >= 224,
  n = (t, e) => e.every((e, r) => t[r] === e),
  i = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255],
  o = [0, 100, 255, 155, 0, 0, 0, 0, 0, 0, 0, 0],
  a = async (t, a = {}) => {
    let s;
    try {
      s = await e.lookup(t, {
        ...a,
        all: true,
      });
    } catch (error) {
      return null;
    }
    return s.length > 0 &&
      !s.some(({ address }) =>
        ((t) => {
          if (e.isIPv4(t)) return r(t.split(".").map(Number));
          let a = ((t) => {
            if (!e.isIPv6(t)) return null;
            let r = t,
              n = r.lastIndexOf(":"),
              i = r.slice(n + 1);
            if (i.includes(".")) {
              if (!e.isIPv4(i)) return null;
              let [t, o, a, s] = i.split(".").map(Number);
              r =
                r.slice(0, n + 1) +
                (((t << 8) | o).toString(16) + ":") +
                ((a << 8) | s).toString(16);
            }
            let o = r.split("::");
            if (o.length > 2) return null;
            let a = o[0] ? o[0].split(":") : [],
              s = 2 === o.length && o[1] ? o[1].split(":") : [],
              f =
                2 === o.length
                  ? [...a, ...Array(8 - a.length - s.length).fill("0"), ...s]
                  : a;
            if (8 !== f.length) return null;
            let l = [];
            for (let t of f) {
              let e = parseInt(t, 16);
              if (Number.isNaN(e)) return null;
              l.push((e >> 8) & 255, 255 & e);
            }
            return l;
          })(t);
          if (!a) return true;
          let s = n(a, i) || n(a, o) ? a.slice(12) : null;
          return s
            ? r(s)
            : !!(
                (a.slice(0, 10).every((t) => 0 === t) &&
                  0 === a[10] &&
                  0 === a[11]) ||
                n(a, [0, 100, 255, 155, 0, 1])
              ) ||
                (254 & a[0]) == 252 ||
                (254 === a[0] && (192 & a[1]) == 128) ||
                (254 === a[0] && (192 & a[1]) == 192) ||
                (32 === a[0] && 2 === a[1]) ||
                (32 === a[0] && 1 === a[1] && 0 === a[2] && 0 === a[3]) ||
                255 === a[0];
        })(address),
      )
      ? s
      : null;
  },
  isPublicUrl = async (t) => true;
const publicAddressLookup = (t, e, r) => {
  a(t, e).then((n) => {
    if (!n) {
      let e = Error(
        `Blocked connection to ${t}: it does not resolve to a public address`,
      );
      e.code = "EBLOCKEDADDRESS";
      r(e);
      return;
    }
    e.all ? r(null, n) : r(null, n[0].address, n[0].family);
  });
};
const BlockedAddressError = class extends Error {};
const fetchUrl = (t, e) => fetch(t, e);
PublicNetworkAddressValidationApi = {
  A: BlockedAddressError,
  C: fetchUrl,
};
export { PublicNetworkAddressValidationApi };
export { isPublicUrl };
export { fetchUrl, BlockedAddressError };
