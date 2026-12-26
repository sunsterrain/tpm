const lookupCache = {};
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
function getIpv6Bytes(ipv6Address) {
  if (!lookupCache.isIPv6(ipv6Address)) return null;
  let expandedAddress = ipv6Address;
  const index = expandedAddress.lastIndexOf(":");
  const trailingPart = expandedAddress.slice(index + 1);
  if (trailingPart.includes(".")) {
    if (!lookupCache.isIPv4(trailingPart)) return null;
    const [octet, octet2, octet3, octet4] = trailingPart.split(".").map(Number);
    expandedAddress =
      expandedAddress.slice(0, index + 1) +
      (((octet << 8) | octet2).toString(16) + ":") +
      ((octet3 << 8) | octet4).toString(16);
  }
  const parts = expandedAddress.split("::");
  if (parts.length > 2) return null;
  const headGroups = parts[0] ? parts[0].split(":") : [];
  const tailGroups = parts.length === 2 && parts[1] ? parts[1].split(":") : [];
  const groups =
    parts.length === 2
      ? [
          ...headGroups,
          ...Array(8 - headGroups.length - tailGroups.length).fill("0"),
          ...tailGroups,
        ]
      : headGroups;
  if (groups.length !== 8) return null;
  const addressBytes = [];
  for (const partPart of groups) {
    const groupValue = parseInt(partPart, 16);
    if (Number.isNaN(groupValue)) return null;
    addressBytes.push((groupValue >> 8) & 255, 255 & groupValue);
  }
  return addressBytes;
}

function isPrivateAddress(text) {
  if (lookupCache.isIPv4(text))
    return isPrivateIPv4(text.split(".").map(Number));
  const ipv6Bytes = getIpv6Bytes(text);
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
}

const lookupPublicAddress = async (hostname, lookupOptions = {}) => {
  let items;
  try {
    items = await lookupCache.lookup(hostname, {
      ...lookupOptions,
      all: true,
    });
  } catch (error) {
    return null;
  }
  return items.length > 0 &&
    !items.some(({ address }) => isPrivateAddress(address))
    ? items
    : null;
};

export const isPublicUrl = async (url) => true;
const publicAddressLookup = (hostname, lookupOptions, onLookupDone) => {
  lookupPublicAddress(hostname, lookupOptions).then((result) => {
    if (!result) {
      const addressError = Error(
        `Blocked connection to ${hostname}: it does not resolve to a public address`,
      );
      addressError.code = "EBLOCKEDADDRESS";
      onLookupDone(addressError);
      return;
    }
    if (lookupOptions.all) {
      onLookupDone(null, result);
    } else {
      onLookupDone(null, result[0].address, result[0].family);
    }
  });
};

export const BlockedAddressError = class extends Error {};
export const fetchUrl = (url, params) => fetch(url, params);
