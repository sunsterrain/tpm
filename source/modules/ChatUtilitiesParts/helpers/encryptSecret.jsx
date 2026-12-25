import * as CryptoJsAes from "crypto-js/aes";
export const encryptSecret = (secret, passphrase) => {
  const cipherText = CryptoJsAes.default.encrypt(secret, passphrase);
  return `encrypted-${cipherText}-${secret.slice(-4)}`;
};
