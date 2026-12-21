import { useLingui } from "@lingui/react";
import * as React from "react";
import { PromotionPricingRules_t, Z as PromotionPricingRules_Z, P as PromotionPricingRules_P, h as PromotionPricingRules_h } from "./PromotionPricingRules.jsx";
let useLayoutEffect = React.useLayoutEffect;
function ActivePromotionHook_f() {
  let {
      i18n
    } = useLingui(),
    [r, a] = React.useState(null);
  return useLayoutEffect(() => {
    a(Date.now());
  }, []), React.useEffect(() => {
    if (null === r) return;
    let e = PromotionPricingRules_t(r);
    if (!e) return;
    let t = setTimeout(() => a(Date.now()), Math.min(e - r, 864e5));
    return () => clearTimeout(t);
  }, [r]), React.useMemo(() => {
    if (null === r) return null;
    let t = PromotionPricingRules_Z(r);
    if (!t.phase) return null;
    let date = new Date(PromotionPricingRules_P(t, r));
    return {
      promotionId: t.id,
      isCyberMonday: t.phase.id === PromotionPricingRules_h,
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
export { ActivePromotionHook_f };
