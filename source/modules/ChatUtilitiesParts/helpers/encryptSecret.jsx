import * as CryptoJsAes from "crypto-js/aes";
export const encryptSecret = (value2, value3) => {
  const value4 = CryptoJsAes.default.encrypt(value2, value3);
  return `encrypted-${value4}-${value2.slice(-4)}`;
};
