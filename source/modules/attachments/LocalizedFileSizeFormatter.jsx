import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let LocalizedFileSizeFormatterApi;
var LinguiCore = LinguiCoreImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let a = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];
LocalizedFileSizeFormatterApi = {
  f: function (e, s = 2) {
    let i = LinguiCore.f.locale || "en";
    if ("en" === i) return (0, ChatUtilitiesApi.formatBytes)(e, s);
    let n = e >= 1 ? Math.min(Math.floor(Math.log(e) / Math.log(1e3)), a.length - 1) : 0;
    return new Intl.NumberFormat([i, "en"], {
      style: "unit",
      unit: a[n],
      unitDisplay: "short",
      maximumFractionDigits: Math.max(s, 0)
    }).format(e / 1e3 ** n);
  }
};
export { LocalizedFileSizeFormatterApi };
