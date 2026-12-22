import "./SharedEnvironment.jsx";
const options = {};
const isPrivateIPv4 = ([value, value2, value3]) =>
  value === 0 ||
  value === 10 ||
  value === 127 ||
  (value === 100 && value2 >= 64 && value2 <= 127) ||
  (value === 169 && value2 === 254) ||
  (value === 172 && value2 >= 16 && value2 <= 31) ||
  (value === 192 && value2 === 0 && (value3 === 0 || value3 === 2)) ||
  (value === 192 && value2 === 168) ||
  (value === 198 && (value2 === 18 || value2 === 19)) ||
  value >= 224;
const startsWithBytes = (value, items) =>
  items.every((item, index) => value[index] === item);
const IPV4_MAPPED_PREFIX = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255];
const NAT64_PREFIX = [0, 100, 255, 155, 0, 0, 0, 0, 0, 0, 0, 0];
const lookupPublicAddress = async (value, value2 = {}) => {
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
          return isPrivateIPv4(text.split(".").map(Number));
        const value3 = ((value4) => {
          if (!options.isIPv6(value4)) return null;
          let text2 = value4;
          const index = text2.lastIndexOf(":");
          const sliced = text2.slice(index + 1);
          if (sliced.includes(".")) {
            if (!options.isIPv4(sliced)) return null;
            const [value5, value6, value7, value8] = sliced
              .split(".")
              .map(Number);
            text2 =
              text2.slice(0, index + 1) +
              (((value5 << 8) | value6).toString(16) + ":") +
              ((value7 << 8) | value8).toString(16);
          }
          const parts = text2.split("::");
          if (parts.length > 2) return null;
          const partParts = parts[0] ? parts[0].split(":") : [];
          const partParts2 =
            parts.length === 2 && parts[1] ? parts[1].split(":") : [];
          const partParts3 =
            parts.length === 2
              ? [
                  ...partParts,
                  ...Array(8 - partParts.length - partParts2.length).fill("0"),
                  ...partParts2,
                ]
              : partParts;
          if (partParts3.length !== 8) return null;
          const items7 = [];
          for (const partPart of partParts3) {
            const int = parseInt(partPart, 16);
            if (Number.isNaN(int)) return null;
            items7.push((int >> 8) & 255, 255 & int);
          }
          return items7;
        })(text);
        if (!value3) return true;
        const value9 =
          startsWithBytes(value3, IPV4_MAPPED_PREFIX) ||
          startsWithBytes(value3, NAT64_PREFIX)
            ? value3.slice(12)
            : null;
        return value9
          ? isPrivateIPv4(value9)
          : !!(
              (value3.slice(0, 10).every((item) => item === 0) &&
                value3[10] === 0 &&
                value3[11] === 0) ||
              startsWithBytes(value3, [0, 100, 255, 155, 0, 1])
            ) ||
              (254 & value3[0]) == 252 ||
              (value3[0] === 254 && (192 & value3[1]) == 128) ||
              (value3[0] === 254 && (192 & value3[1]) == 192) ||
              (value3[0] === 32 && value3[1] === 2) ||
              (value3[0] === 32 &&
                value3[1] === 1 &&
                value3[2] === 0 &&
                value3[3] === 0) ||
              value3[0] === 255;
      })(address),
    )
    ? items
    : null;
};
const isPublicUrl = async (url) => true;
const publicAddressLookup = (value, value2, callback4) => {
  lookupPublicAddress(value, value2).then((result) => {
    if (!result) {
      const ErrorResult = Error(
        `Blocked connection to ${value}: it does not resolve to a public address`,
      );
      ErrorResult.code = "EBLOCKEDADDRESS";
      callback4(ErrorResult);
      return;
    }
    if (value2.all) {
      callback4(null, result);
    } else {
      callback4(null, result[0].address, result[0].family);
    }
  });
};
const BlockedAddressError = class extends Error {};
const fetchUrl = (url, params) => fetch(url, params);
export { isPublicUrl };
export { fetchUrl, BlockedAddressError };
