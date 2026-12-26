import * as CryptoJsAes from "crypto-js/aes";
import * as CryptoJsEncUtf8 from "crypto-js/enc-utf8";
import sha256 from "crypto-js/sha256";
import * as CryptoJsEncHex from "crypto-js/enc-hex";
import md5 from "md5";

export const decryptPayload = (text, passphrase) => {
  let encryptedText = text.replace("encrypted-", "");
  encryptedText = encryptedText.substring(0, encryptedText.length - 5);
  return CryptoJsAes.default
    .decrypt(encryptedText, passphrase)
    .toString(CryptoJsEncUtf8.default);
};

export const encryptSecret = (secret, passphrase) => {
  const cipherText = CryptoJsAes.default.encrypt(secret, passphrase);
  return `encrypted-${cipherText}-${secret.slice(-4)}`;
};

export const sha256Hex = (text) =>
  sha256(text).toString(CryptoJsEncHex.default);

export const md5Hash = (id) => md5(id);
