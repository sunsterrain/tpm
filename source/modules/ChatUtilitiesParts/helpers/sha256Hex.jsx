import sha256 from "crypto-js/sha256";
import * as CryptoJsEncHex from "crypto-js/enc-hex";
export const sha256Hex = (text) =>
  sha256(text).toString(CryptoJsEncHex.default);
