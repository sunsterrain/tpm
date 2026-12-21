import * as FastJsonStableStringify from "fast-json-stable-stringify";
function helper(value, number) {
  if ("number" == typeof number) {
    let text3 = number.toString();
    if (text3.includes(".")) {
      let [value2, text4] = text3.split(".");
      if (text4.length > 10)
        return Number(`${value2}.${text4.substring(0, 10)}`);
    }
  }
  return number;
}
let callback4 = (value) => ({
  ...JSON.parse(JSON.stringify(value, helper)),
  syncedAt: null,
  deletedAt: null,
});
export let callback5 = (value, value2) => ({
  equal:
    (0, FastJsonStableStringify.default)(callback4(value)) ===
    (0, FastJsonStableStringify.default)(callback4(value2)),
});
