import stableStringify from "fast-json-stable-stringify";
function trimLongDecimals(value, number) {
  if (typeof number == "number") {
    const text3 = number.toString();
    if (text3.includes(".")) {
      const [value2, text4] = text3.split(".");
      if (text4.length > 10)
        return Number(`${value2}.${text4.substring(0, 10)}`);
    }
  }
  return number;
}
const normaliseForComparison = (remoteChat) => ({
  ...JSON.parse(JSON.stringify(remoteChat, trimLongDecimals)),
  syncedAt: null,
  deletedAt: null,
});
const compareChatsForSync = (remoteChat, remoteChat2) => ({
  equal:
    stableStringify(normaliseForComparison(remoteChat)) ===
    stableStringify(normaliseForComparison(remoteChat2)),
});
export { compareChatsForSync };
