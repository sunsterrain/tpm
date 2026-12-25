import "./SharedEnvironment.jsx";
const options = {};
const isPrivateIPv4 = ([firstOctet, secondOctet, thirdOctet]) =>
  firstOctet === 0 ||
  firstOctet === 10 ||
  firstOctet === 127 ||
  (firstOctet === 100 && secondOctet >= 64 && secondOctet <= 127) ||
  (firstOctet === 169 && secondOctet === 254) ||
  (firstOctet === 172 && secondOctet >= 16 && secondOctet <= 31) ||
  (firstOctet === 192 &&
    secondOctet === 0 &&
    (thirdOctet === 0 || thirdOctet === 2)) ||
  (firstOctet === 192 && secondOctet === 168) ||
  (firstOctet === 198 && (secondOctet === 18 || secondOctet === 19)) ||
  firstOctet >= 224;
const startsWithBytes = (bytes, items) =>
  items.every((item, index) => bytes[index] === item);
const IPV4_MAPPED_PREFIX = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255];
const NAT64_PREFIX = [0, 100, 255, 155, 0, 0, 0, 0, 0, 0, 0, 0];
const lookupPublicAddress = async (hostname, lookupOptions = {}) => {
  let items;
  try {
    items = await options.lookup(hostname, {
      ...lookupOptions,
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
        const ipv6Bytes = ((ipv6Address) => {
          if (!options.isIPv6(ipv6Address)) return null;
          let expandedAddress = ipv6Address;
          const index = expandedAddress.lastIndexOf(":");
          const sliced = expandedAddress.slice(index + 1);
          if (sliced.includes(".")) {
            if (!options.isIPv4(sliced)) return null;
            const [octet1, octet2, octet3, octet4] = sliced
              .split(".")
              .map(Number);
            expandedAddress =
              expandedAddress.slice(0, index + 1) +
              (((octet1 << 8) | octet2).toString(16) + ":") +
              ((octet3 << 8) | octet4).toString(16);
          }
          const parts = expandedAddress.split("::");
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
          const addressBytes = [];
          for (const partPart of partParts3) {
            const int = parseInt(partPart, 16);
            if (Number.isNaN(int)) return null;
            addressBytes.push((int >> 8) & 255, 255 & int);
          }
          return addressBytes;
        })(text);
        if (!ipv6Bytes) return true;
        const embeddedIPv4Bytes =
          startsWithBytes(ipv6Bytes, IPV4_MAPPED_PREFIX) ||
          startsWithBytes(ipv6Bytes, NAT64_PREFIX)
            ? ipv6Bytes.slice(12)
            : null;
        return embeddedIPv4Bytes
          ? isPrivateIPv4(embeddedIPv4Bytes)
          : !!(
              (ipv6Bytes.slice(0, 10).every((item) => item === 0) &&
                ipv6Bytes[10] === 0 &&
                ipv6Bytes[11] === 0) ||
              startsWithBytes(ipv6Bytes, [0, 100, 255, 155, 0, 1])
            ) ||
              (254 & ipv6Bytes[0]) == 252 ||
              (ipv6Bytes[0] === 254 && (192 & ipv6Bytes[1]) == 128) ||
              (ipv6Bytes[0] === 254 && (192 & ipv6Bytes[1]) == 192) ||
              (ipv6Bytes[0] === 32 && ipv6Bytes[1] === 2) ||
              (ipv6Bytes[0] === 32 &&
                ipv6Bytes[1] === 1 &&
                ipv6Bytes[2] === 0 &&
                ipv6Bytes[3] === 0) ||
              ipv6Bytes[0] === 255;
      })(address),
    )
    ? items
    : null;
};
const isPublicUrl = async (url) => true;
const publicAddressLookup = (hostname, lookupOptions, onLookupDone) => {
  lookupPublicAddress(hostname, lookupOptions).then((result) => {
    if (!result) {
      const ErrorResult = Error(
        `Blocked connection to ${hostname}: it does not resolve to a public address`,
      );
      ErrorResult.code = "EBLOCKEDADDRESS";
      onLookupDone(ErrorResult);
      return;
    }
    if (lookupOptions.all) {
      onLookupDone(null, result);
    } else {
      onLookupDone(null, result[0].address, result[0].family);
    }
  });
};
const BlockedAddressError = class extends Error {};
const fetchUrl = (url, params) => fetch(url, params);
export { isPublicUrl };
export { fetchUrl, BlockedAddressError };
