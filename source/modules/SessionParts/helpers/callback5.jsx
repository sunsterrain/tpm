import stableStringify from "fast-json-stable-stringify";
function helper(value, number) {
  if (typeof number == "number") {
    let text3 = number.toString();
    if (text3.includes(".")) {
      let [value2, text4] = text3.split(".");
      if (text4.length > 10)
        return Number(`${value2}.${text4.substring(0, 10)}`);
    }
  }
  return number;
}
let normaliseForComparison = (value) => ({
  ...JSON.parse(JSON.stringify(value, helper)),
  syncedAt: null,
  deletedAt: null,
});
let compareChatsForSync = (value, value2) => ({
  equal:
    stableStringify(normaliseForComparison(value)) ===
    stableStringify(normaliseForComparison(value2)),
});
export { compareChatsForSync };
