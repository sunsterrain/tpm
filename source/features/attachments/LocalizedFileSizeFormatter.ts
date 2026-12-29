import { i18n } from "@lingui/core";
import { formatBytes } from "../../shared/utils/text.ts";

const SIZE_UNITS = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];
export function LocalizedFileSizeFormatter(props: number, number = 2) {
  const locale = i18n.locale || "en";
  if (locale === "en") return formatBytes(props, number);
  const unitIndex =
    props >= 1 ? Math.min(Math.floor(Math.log(props) / Math.log(1000)), SIZE_UNITS.length - 1) : 0;
  return new Intl.NumberFormat([locale, "en"], {
    style: "unit",
    unit: SIZE_UNITS[unitIndex],
    unitDisplay: "short",
    maximumFractionDigits: Math.max(number, 0),
  }).format(props / 1000 ** unitIndex);
}
