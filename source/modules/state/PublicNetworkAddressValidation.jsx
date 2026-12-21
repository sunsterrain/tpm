import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./SharedEnvironment.jsx";
let PublicNetworkAddressValidationApi;
let options = {};
SharedEnvironmentApiImport;
let callback = ([value, value2, value3]) =>
    0 === value ||
    10 === value ||
    127 === value ||
    (100 === value && value2 >= 64 && value2 <= 127) ||
    (169 === value && 254 === value2) ||
    (172 === value && value2 >= 16 && value2 <= 31) ||
    (192 === value && 0 === value2 && (0 === value3 || 2 === value3)) ||
    (192 === value && 168 === value2) ||
    (198 === value && (18 === value2 || 19 === value2)) ||
    value >= 224,
  callback2 = (value, items) =>
    items.every((item, index) => value[index] === item),
  items2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255],
  items3 = [0, 100, 255, 155, 0, 0, 0, 0, 0, 0, 0, 0],
  callback3 = async (value, value2 = {}) => {
    let items;
    try {
      items = await options.lookup(value, {
        ...value2,
        all: true,
      });
    } catch (error) {
      return null;
    }
    return items.length > 0 &&
      !items.some(({ address }) =>
        ((text) => {
          if (options.isIPv4(text))
            return callback(text.split(".").map(Number));
          let value3 = ((value4) => {
            if (!options.isIPv6(value4)) return null;
            let text2 = value4,
              index = text2.lastIndexOf(":"),
              sliced = text2.slice(index + 1);
            if (sliced.includes(".")) {
              if (!options.isIPv4(sliced)) return null;
              let [value5, value6, value7, value8] = sliced
                .split(".")
                .map(Number);
              text2 =
                text2.slice(0, index + 1) +
                (((value5 << 8) | value6).toString(16) + ":") +
                ((value7 << 8) | value8).toString(16);
            }
            let parts = text2.split("::");
            if (parts.length > 2) return null;
            let items4 = parts[0] ? parts[0].split(":") : [],
              items5 =
                2 === parts.length && parts[1] ? parts[1].split(":") : [],
              items6 =
                2 === parts.length
                  ? [
                      ...items4,
                      ...Array(8 - items4.length - items5.length).fill("0"),
                      ...items5,
                    ]
                  : items4;
            if (8 !== items6.length) return null;
            let items7 = [];
            for (let item of items6) {
              let int = parseInt(item, 16);
              if (Number.isNaN(int)) return null;
              items7.push((int >> 8) & 255, 255 & int);
            }
            return items7;
          })(text);
          if (!value3) return true;
          let value9 =
            callback2(value3, items2) || callback2(value3, items3)
              ? value3.slice(12)
              : null;
          return value9
            ? callback(value9)
            : !!(
                (value3.slice(0, 10).every((item) => 0 === item) &&
                  0 === value3[10] &&
                  0 === value3[11]) ||
                callback2(value3, [0, 100, 255, 155, 0, 1])
              ) ||
                (254 & value3[0]) == 252 ||
                (254 === value3[0] && (192 & value3[1]) == 128) ||
                (254 === value3[0] && (192 & value3[1]) == 192) ||
                (32 === value3[0] && 2 === value3[1]) ||
                (32 === value3[0] &&
                  1 === value3[1] &&
                  0 === value3[2] &&
                  0 === value3[3]) ||
                255 === value3[0];
        })(address),
      )
      ? items
      : null;
  },
  isPublicUrl = async (value) => true;
const publicAddressLookup = (value, value2, callback4) => {
  callback3(value, value2).then((result) => {
    if (!result) {
      let ErrorResult = Error(
        `Blocked connection to ${value}: it does not resolve to a public address`,
      );
      ErrorResult.code = "EBLOCKEDADDRESS";
      callback4(ErrorResult);
      return;
    }
    value2.all
      ? callback4(null, result)
      : callback4(null, result[0].address, result[0].family);
  });
};
const BlockedAddressError = class extends Error {};
const fetchUrl = (url, value) => fetch(url, value);
PublicNetworkAddressValidationApi = {
  A: BlockedAddressError,
  C: fetchUrl,
};
export { PublicNetworkAddressValidationApi };
export { isPublicUrl };
export { fetchUrl, BlockedAddressError };
