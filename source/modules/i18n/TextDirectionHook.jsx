import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { RightToLeftLayoutUtilitiesApi as RightToLeftLayoutUtilitiesApiImport } from "./RightToLeftLayoutUtilities.jsx";
let TextDirectionHookApi;
var LinguiReact = LinguiReactImport,
  RightToLeftLayoutUtilitiesApi = RightToLeftLayoutUtilitiesApiImport;
TextDirectionHookApi = {
  f: function () {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      i = (0, RightToLeftLayoutUtilitiesApi.b)(i18n.locale),
      n = "rtl" === i;
    return {
      direction: i,
      isRtl: n,
      inlineStartPlace: n ? "right" : "left",
      inlineEndPlace: n ? "left" : "right"
    };
  }
};
export { TextDirectionHookApi };
