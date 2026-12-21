import * as CryptoJsSha256 from "crypto-js/sha256";
import * as CryptoJsEncHex from "crypto-js/enc-hex";
export let sha256Hex = (value2) =>
  (0, CryptoJsSha256.default)(value2).toString(CryptoJsEncHex.default);
