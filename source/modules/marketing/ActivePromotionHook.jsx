import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { PromotionPricingRulesApi as PromotionPricingRulesApiImport } from "./PromotionPricingRules.jsx";
let ActivePromotionHookApi;
var LinguiReact = LinguiReactImport,
  React = ReactImport,
  PromotionPricingRulesApi = PromotionPricingRulesApiImport;
let useLayoutEffect = React.useLayoutEffect;
ActivePromotionHookApi = {
  f: function () {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      [r, a] = (0, React.useState)(null);
    return useLayoutEffect(() => {
      a(Date.now());
    }, []), (0, React.useEffect)(() => {
      if (null === r) return;
      let e = (0, PromotionPricingRulesApi.t)(r);
      if (!e) return;
      let t = setTimeout(() => a(Date.now()), Math.min(e - r, 864e5));
      return () => clearTimeout(t);
    }, [r]), (0, React.useMemo)(() => {
      if (null === r) return null;
      let t = (0, PromotionPricingRulesApi.Z)(r);
      if (!t.phase) return null;
      let date = new Date((0, PromotionPricingRulesApi.P)(t, r));
      return {
        promotionId: t.id,
        isCyberMonday: t.phase.id === PromotionPricingRulesApi.h,
        percentOff: t.premium.percentOff,
        code: t.premium.paddleDiscountCode,
        endDate: i18n.date(date, {
          month: "long",
          day: "numeric"
        }),
        endDateShort: i18n.date(date, {
          month: "short",
          day: "numeric"
        })
      };
    }, [r, i18n]);
  }
};
export { ActivePromotionHookApi };
