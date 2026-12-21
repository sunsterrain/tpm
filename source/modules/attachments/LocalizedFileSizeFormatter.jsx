import { i18n } from "@lingui/core";
import { formatBytes } from "../ChatUtilities.jsx";
let a = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];
function LocalizedFileSizeFormatter(e, s = 2) {
  let i = i18n.locale || "en";
  if ("en" === i) return formatBytes(e, s);
  let n =
    e >= 1
      ? Math.min(Math.floor(Math.log(e) / Math.log(1e3)), a.length - 1)
      : 0;
  return new Intl.NumberFormat([i, "en"], {
    style: "unit",
    unit: a[n],
    unitDisplay: "short",
    maximumFractionDigits: Math.max(s, 0),
  }).format(e / 1e3 ** n);
}
export { LocalizedFileSizeFormatter };
