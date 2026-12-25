import * as CryptoJsAes from "crypto-js/aes";
import * as CryptoJsEncUtf8 from "crypto-js/enc-utf8";
export const decryptPayload = (text, passphrase) => {
  let replaced = text.replace("encrypted-", "");
  replaced = replaced.substring(0, replaced.length - 5);
  return CryptoJsAes.default
    .decrypt(replaced, passphrase)
    .toString(CryptoJsEncUtf8.default);
};
