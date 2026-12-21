let WebCryptoUtilitiesSection7;
let WebCryptoUtilitiesSection6;
let WebCryptoUtilitiesSection5;
let WebCryptoUtilitiesSection4;
let WebCryptoUtilitiesSection3;
let WebCryptoUtilitiesSection2;
let WebCryptoUtilitiesSection1;
let value = crypto;
const isCryptoKey = (value2) => value2 instanceof CryptoKey;
WebCryptoUtilitiesSection7 = {
  U: value,
  L: isCryptoKey,
};
let callback = async (value2, value3) => {
  let text = `SHA-${value2.slice(-3)}`;
  return new Uint8Array(await value.subtle.digest(text, value3));
};
WebCryptoUtilitiesSection6 = {
  f: callback,
};
let textEncoder = new TextEncoder(),
  textDecoder = new TextDecoder();
function callback2(...args) {
  let uint8Array = new Uint8Array(
      args.reduce((accumulator, { length }) => accumulator + length, 0),
    ),
    number = 0;
  for (let arg of args) {
    uint8Array.set(arg, number);
    number += arg.length;
  }
  return uint8Array;
}
function callback3(value2, value3, value4) {
  if (value3 < 0 || value3 >= 0x100000000)
    throw RangeError(
      `value must be >= 0 and <= 4294967295. Received ${value3}`,
    );
  value2.set(
    [value3 >>> 24, value3 >>> 16, value3 >>> 8, 255 & value3],
    value4,
  );
}
function callback4(value2) {
  let uint8Array = new Uint8Array(4);
  callback3(uint8Array, value2);
  return uint8Array;
}
async function helper(list, value2, list2) {
  let value3 = Math.ceil((value2 >> 3) / 32),
    uint8Array = new Uint8Array(32 * value3);
  for (let index = 0; index < value3; index++) {
    let uint8Array2 = new Uint8Array(4 + list.length + list2.length);
    uint8Array2.set(callback4(index + 1));
    uint8Array2.set(list, 4);
    uint8Array2.set(list2, 4 + list.length);
    uint8Array.set(await callback("sha256", uint8Array2), 32 * index);
  }
  return uint8Array.slice(0, value2 >> 3);
}
function lengthPrefixed(list) {
  return callback2(callback4(list.length), list);
}
function joinLabelAndBytes(value2, value3) {
  return callback2(textEncoder.encode(value2), new Uint8Array([0]), value3);
}
function encodeUint64BE(value2) {
  let value3 = Math.floor(value2 / 0x100000000),
    uint8Array = new Uint8Array(8);
  callback3(uint8Array, value3, 0);
  callback3(uint8Array, value2 % 0x100000000, 4);
  return uint8Array;
}
WebCryptoUtilitiesSection5 = {
  w: callback2,
  p: helper,
  P: textDecoder,
  h: textEncoder,
  F: lengthPrefixed,
  r: joinLabelAndBytes,
  T: callback4,
  U: encodeUint64BE,
};
let callback5 = (value2) => {
    let text = value2;
    "string" == typeof text && (text = textEncoder.encode(text));
    let items = [];
    for (let index = 0; index < text.length; index += 32768)
      items.push(
        String.fromCharCode.apply(null, text.subarray(index, index + 32768)),
      );
    return btoa(items.join(""));
  },
  helper2 = (value2) =>
    callback5(value2).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_"),
  callback6 = (text) => {
    let text2 = atob(text),
      uint8Array = new Uint8Array(text2.length);
    for (let index = 0; index < text2.length; index++)
      uint8Array[index] = text2.charCodeAt(index);
    return uint8Array;
  },
  callback7 = (value2) => {
    let text = value2;
    text instanceof Uint8Array && (text = textDecoder.decode(text));
    text = text.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
    try {
      return callback6(text);
    } catch {
      throw TypeError("The input to be decoded is not correctly encoded.");
    }
  };
function callback8(object) {
  if (
    "object" != typeof object ||
    null === object ||
    "[object Object]" !== Object.prototype.toString.call(object)
  )
    return false;
  if (null === Object.getPrototypeOf(object)) return true;
  let value2 = object;
  for (; null !== Object.getPrototypeOf(value2); )
    value2 = Object.getPrototypeOf(value2);
  return Object.getPrototypeOf(object) === value2;
}
WebCryptoUtilitiesSection4 = {
  G: callback7,
  F: callback6,
  q: helper2,
  Y: callback5,
};
WebCryptoUtilitiesSection3 = {
  decode: callback7,
  encode: helper2,
};
WebCryptoUtilitiesSection2 = {
  f: callback8,
};
class value5 extends Error {
  constructor(value2, value3) {
    super(value2, value3);
    this.code = "ERR_JOSE_GENERIC";
    this.name = this.constructor.name;
    Error.captureStackTrace?.(this, this.constructor);
  }
}
value5.code = "ERR_JOSE_GENERIC";
class value6 extends value5 {
  constructor(value2, value3, value4 = "unspecified", value7 = "unspecified") {
    super(value2, {
      cause: {
        claim: value4,
        reason: value7,
        payload: value3,
      },
    });
    this.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
    this.claim = value4;
    this.reason = value7;
    this.payload = value3;
  }
}
value6.code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
class value8 extends value5 {
  constructor(value2, value3, value4 = "unspecified", value7 = "unspecified") {
    super(value2, {
      cause: {
        claim: value4,
        reason: value7,
        payload: value3,
      },
    });
    this.code = "ERR_JWT_EXPIRED";
    this.claim = value4;
    this.reason = value7;
    this.payload = value3;
  }
}
value8.code = "ERR_JWT_EXPIRED";
class value9 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JOSE_ALG_NOT_ALLOWED";
  }
}
value9.code = "ERR_JOSE_ALG_NOT_ALLOWED";
class value10 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JOSE_NOT_SUPPORTED";
  }
}
value10.code = "ERR_JOSE_NOT_SUPPORTED";
class value11 extends value5 {
  constructor(value2 = "decryption operation failed", value3) {
    super(value2, value3);
    this.code = "ERR_JWE_DECRYPTION_FAILED";
  }
}
value11.code = "ERR_JWE_DECRYPTION_FAILED";
class value12 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWE_INVALID";
  }
}
value12.code = "ERR_JWE_INVALID";
class value13 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWS_INVALID";
  }
}
value13.code = "ERR_JWS_INVALID";
class value14 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWT_INVALID";
  }
}
value14.code = "ERR_JWT_INVALID";
class value15 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWK_INVALID";
  }
}
value15.code = "ERR_JWK_INVALID";
class value16 extends value5 {
  constructor() {
    super(...arguments);
    this.code = "ERR_JWKS_INVALID";
  }
}
value16.code = "ERR_JWKS_INVALID";
class value17 extends value5 {
  constructor(
    value2 = "no applicable key found in the JSON Web Key Set",
    value3,
  ) {
    super(value2, value3);
    this.code = "ERR_JWKS_NO_MATCHING_KEY";
  }
}
value17.code = "ERR_JWKS_NO_MATCHING_KEY";
class value18 extends value5 {
  constructor(
    value2 = "multiple matching keys found in the JSON Web Key Set",
    value3,
  ) {
    super(value2, value3);
    this.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
  }
}
value18.code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
class value19 extends value5 {
  constructor(value2 = "request timed out", value3) {
    super(value2, value3);
    this.code = "ERR_JWKS_TIMEOUT";
  }
}
value19.code = "ERR_JWKS_TIMEOUT";
class value20 extends value5 {
  constructor(value2 = "signature verification failed", value3) {
    super(value2, value3);
    this.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
  }
}
value20.code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
WebCryptoUtilitiesSection1 = {
  JOSEAlgNotAllowed: value9,
  JOSEError: value5,
  JOSENotSupported: value10,
  JWEDecryptionFailed: value11,
  JWEInvalid: value12,
  JWKInvalid: value15,
  JWKSInvalid: value16,
  JWKSMultipleMatchingKeys: value18,
  JWKSNoMatchingKey: value17,
  JWKSTimeout: value19,
  JWSInvalid: value13,
  JWSSignatureVerificationFailed: value20,
  JWTClaimValidationFailed: value6,
  JWTExpired: value8,
  JWTInvalid: value14,
};
function WebCryptoUtilities(props) {
  let callback7Result, object;
  if ("string" != typeof props)
    throw new value14(
      "JWTs must use Compact JWS serialization, JWT must be a string",
    );
  let { 1: value2, length } = props.split(".");
  if (5 === length)
    throw new value14(
      "Only JWTs using Compact JWS serialization can be decoded",
    );
  if (3 !== length) throw new value14("Invalid JWT");
  if (!value2) throw new value14("JWTs must contain a payload");
  try {
    callback7Result = callback7(value2);
  } catch {
    throw new value14("Failed to base64url decode the payload");
  }
  try {
    object = JSON.parse(textDecoder.decode(callback7Result));
  } catch {
    throw new value14("Failed to parse the decoded payload as JSON");
  }
  if (!callback8(object)) throw new value14("Invalid JWT Claims Set");
  return object;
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
