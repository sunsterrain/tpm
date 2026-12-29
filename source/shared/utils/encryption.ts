import AES from "crypto-js/aes";
import encUtf8 from "crypto-js/enc-utf8";
import sha256 from "crypto-js/sha256";
import encHex from "crypto-js/enc-hex";
import md5 from "md5";

export const decryptPayload = (text: string, passphrase: string) => {
  let encryptedText = text.replace("encrypted-", "");
  encryptedText = encryptedText.substring(0, encryptedText.length - 5);
  return AES.decrypt(encryptedText, passphrase).toString(encUtf8);
};

export const encryptSecret = (secret: string, passphrase: string) => {
  const cipherText = AES.encrypt(secret, passphrase);
  return `encrypted-${cipherText}-${secret.slice(-4)}`;
};

export const sha256Hex = (text: string) => sha256(text).toString(encHex);

export const md5Hash = (id: string) => md5(id);
