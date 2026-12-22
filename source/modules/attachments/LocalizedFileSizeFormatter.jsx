import { i18n } from "@lingui/core";
import { formatBytes } from "../ChatUtilities.jsx";
const list = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];
function LocalizedFileSizeFormatter(props, number = 2) {
  const locale = i18n.locale || "en";
  if (locale === "en") return formatBytes(props, number);
  const number2 =
    props >= 1
      ? Math.min(Math.floor(Math.log(props) / Math.log(1e3)), list.length - 1)
      : 0;
  return new Intl.NumberFormat([locale, "en"], {
    style: "unit",
    unit: list[number2],
    unitDisplay: "short",
    maximumFractionDigits: Math.max(number, 0),
  }).format(props / 1e3 ** number2);
}
export { LocalizedFileSizeFormatter };
