import sha256 from "crypto-js/sha256";
import * as CryptoJsEncHex from "crypto-js/enc-hex";
export const sha256Hex = (value2) =>
  sha256(value2).toString(CryptoJsEncHex.default);
