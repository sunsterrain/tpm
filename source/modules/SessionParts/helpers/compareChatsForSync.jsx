import stableStringify from "fast-json-stable-stringify";
function trimLongDecimals(inputValue, number) {
  if (typeof number == "number") {
    const numberText = number.toString();
    if (numberText.includes(".")) {
      const [integerPart, decimalPart] = numberText.split(".");
      if (decimalPart.length > 10)
        return Number(`${integerPart}.${decimalPart.substring(0, 10)}`);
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
