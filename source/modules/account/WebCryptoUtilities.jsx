let WebCryptoUtilitiesSection7;
let WebCryptoUtilitiesSection6;
let WebCryptoUtilitiesSection5;
let WebCryptoUtilitiesSection4;
let WebCryptoUtilitiesSection3;
let WebCryptoUtilitiesSection2;
let WebCryptoUtilitiesSection1;
let t = crypto;
const isCryptoKey = (e) => e instanceof CryptoKey;
WebCryptoUtilitiesSection7 = {
  U: t,
  L: isCryptoKey,
};
let r = async (e, r) => {
  let o = `SHA-${e.slice(-3)}`;
  return new Uint8Array(await t.subtle.digest(o, r));
};
WebCryptoUtilitiesSection6 = {
  f: r,
};
let textEncoder = new TextEncoder(),
  textDecoder = new TextDecoder();
function n(...e) {
  let t = new Uint8Array(e.reduce((e, { length }) => e + length, 0)),
    r = 0;
  for (let o of e) {
    t.set(o, r);
    r += o.length;
  }
  return t;
}
function i(e, t, r) {
  if (t < 0 || t >= 0x100000000)
    throw RangeError(`value must be >= 0 and <= 4294967295. Received ${t}`);
  e.set([t >>> 24, t >>> 16, t >>> 8, 255 & t], r);
}
function p(e) {
  let t = new Uint8Array(4);
  i(t, e);
  return t;
}
async function s(e, t, o) {
  let a = Math.ceil((t >> 3) / 32),
    n = new Uint8Array(32 * a);
  for (let t = 0; t < a; t++) {
    let a = new Uint8Array(4 + e.length + o.length);
    a.set(p(t + 1));
    a.set(e, 4);
    a.set(o, 4 + e.length);
    n.set(await r("sha256", a), 32 * t);
  }
  return n.slice(0, t >> 3);
}
function lengthPrefixed(e) {
  return n(p(e.length), e);
}
function joinLabelAndBytes(e, t) {
  return n(textEncoder.encode(e), new Uint8Array([0]), t);
}
function encodeUint64BE(e) {
  let t = Math.floor(e / 0x100000000),
    r = new Uint8Array(8);
  i(r, t, 0);
  i(r, e % 0x100000000, 4);
  return r;
}
WebCryptoUtilitiesSection5 = {
  w: n,
  p: s,
  P: textDecoder,
  h: textEncoder,
  F: lengthPrefixed,
  r: joinLabelAndBytes,
  T: p,
  U: encodeUint64BE,
};
let u = (e) => {
    let t = e;
    "string" == typeof t && (t = textEncoder.encode(t));
    let r = [];
    for (let e = 0; e < t.length; e += 32768)
      r.push(String.fromCharCode.apply(null, t.subarray(e, e + 32768)));
    return btoa(r.join(""));
  },
  d = (e) => u(e).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_"),
  l = (e) => {
    let t = atob(e),
      r = new Uint8Array(t.length);
    for (let e = 0; e < t.length; e++) r[e] = t.charCodeAt(e);
    return r;
  },
  c = (e) => {
    let t = e;
    t instanceof Uint8Array && (t = textDecoder.decode(t));
    t = t.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
    try {
      return l(t);
    } catch {
      throw TypeError("The input to be decoded is not correctly encoded.");
    }
  };
function m(e) {
  if (
    "object" != typeof e ||
    null === e ||
    "[object Object]" !== Object.prototype.toString.call(e)
  )
    return false;
  if (null === Object.getPrototypeOf(e)) return true;
  let t = e;
  for (; null !== Object.getPrototypeOf(t); ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t;
}
WebCryptoUtilitiesSection4 = {
  G: c,
  F: l,
  q: d,
  Y: u,
};
WebCryptoUtilitiesSection3 = {
  decode: c,
  encode: d,
};
WebCryptoUtilitiesSection2 = {
  f: m,
};
class g extends Error {
  constructor(e, t) {
    super(e, t);
    this.code = "ERR_JOSE_GENERIC";
    this.name = this.constructor.name;
    Error.captureStackTrace?.(this, this.constructor);
  }
}
g.code = "ERR_JOSE_GENERIC";
class h extends g {
  constructor(e, t, r = "unspecified", o = "unspecified") {
    super(e, {
      cause: {
        claim: r,
        reason: o,
        payload: t,
      },
    });
    this.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
    this.claim = r;
    this.reason = o;
    this.payload = t;
  }
}
h.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
class f extends g {
  constructor(e, t, r = "unspecified", o = "unspecified") {
    super(e, {
      cause: {
        claim: r,
        reason: o,
        payload: t,
      },
    });
    this.code = "ERR_JWT_EXPIRED";
    this.claim = r;
    this.reason = o;
    this.payload = t;
  }
}
f.code = "ERR_JWT_EXPIRED";
class S extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JOSE_ALG_NOT_ALLOWED";
  }
}
S.code = "ERR_JOSE_ALG_NOT_ALLOWED";
class y extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JOSE_NOT_SUPPORTED";
  }
}
y.code = "ERR_JOSE_NOT_SUPPORTED";
class v extends g {
  constructor(e = "decryption operation failed", t) {
    super(e, t);
    this.code = "ERR_JWE_DECRYPTION_FAILED";
  }
}
v.code = "ERR_JWE_DECRYPTION_FAILED";
class x extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWE_INVALID";
  }
}
x.code = "ERR_JWE_INVALID";
class k extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWS_INVALID";
  }
}
k.code = "ERR_JWS_INVALID";
class w extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWT_INVALID";
  }
}
w.code = "ERR_JWT_INVALID";
class D extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWK_INVALID";
  }
}
D.code = "ERR_JWK_INVALID";
class b extends g {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWKS_INVALID";
  }
}
b.code = "ERR_JWKS_INVALID";
class T extends g {
  constructor(e = "no applicable key found in the JSON Web Key Set", t) {
    super(e, t);
    this.code = "ERR_JWKS_NO_MATCHING_KEY";
  }
}
T.code = "ERR_JWKS_NO_MATCHING_KEY";
class I extends g {
  constructor(e = "multiple matching keys found in the JSON Web Key Set", t) {
    super(e, t);
    this.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
  }
}
I.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
class P extends g {
  constructor(e = "request timed out", t) {
    super(e, t);
    this.code = "ERR_JWKS_TIMEOUT";
  }
}
P.code = "ERR_JWKS_TIMEOUT";
class R extends g {
  constructor(e = "signature verification failed", t) {
    super(e, t);
    this.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
  }
}
R.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
WebCryptoUtilitiesSection1 = {
  JOSEAlgNotAllowed: S,
  JOSEError: g,
  JOSENotSupported: y,
  JWEDecryptionFailed: v,
  JWEInvalid: x,
  JWKInvalid: D,
  JWKSInvalid: b,
  JWKSMultipleMatchingKeys: I,
  JWKSNoMatchingKey: T,
  JWKSTimeout: P,
  JWSInvalid: k,
  JWSSignatureVerificationFailed: R,
  JWTClaimValidationFailed: h,
  JWTExpired: f,
  JWTInvalid: w,
};
function WebCryptoUtilities(e) {
  let t, r;
  if ("string" != typeof e)
    throw new w(
      "JWTs must use Compact JWS serialization, JWT must be a string",
    );
  let { 1: o, length } = e.split(".");
  if (5 === length)
    throw new w("Only JWTs using Compact JWS serialization can be decoded");
  if (3 !== length) throw new w("Invalid JWT");
  if (!o) throw new w("JWTs must contain a payload");
  try {
    t = c(o);
  } catch {
    throw new w("Failed to base64url decode the payload");
  }
  try {
    r = JSON.parse(textDecoder.decode(t));
  } catch {
    throw new w("Failed to parse the decoded payload as JSON");
  }
  if (!m(r)) throw new w("Invalid JWT Claims Set");
  return r;
}
export {
  WebCryptoUtilitiesSection1,
  WebCryptoUtilitiesSection2,
  WebCryptoUtilitiesSection3,
  WebCryptoUtilitiesSection4,
  WebCryptoUtilitiesSection5,
  WebCryptoUtilitiesSection6,
  WebCryptoUtilitiesSection7,
};
export { WebCryptoUtilities };
