import { useLingui } from "@lingui/react";
import * as React from "react";
import {
  getNextPromotionChangeTime,
  getActivePromotion,
  getPromotionEnd,
  CYBER_MONDAY_PHASE_ID,
} from "./PromotionPricingRules.jsx";
let useLayoutEffect = React.useLayoutEffect;
function ActivePromotionHook() {
  let { i18n } = useLingui(),
    [r, a] = React.useState(null);
  useLayoutEffect(() => {
    a(Date.now());
  }, []);
  React.useEffect(() => {
    if (null === r) return;
    let e = getNextPromotionChangeTime(r);
    if (!e) return;
    let t = setTimeout(() => a(Date.now()), Math.min(e - r, 864e5));
    return () => clearTimeout(t);
  }, [r]);
  return React.useMemo(() => {
    if (null === r) return null;
    let t = getActivePromotion(r);
    if (!t.phase) return null;
    let date = new Date(getPromotionEnd(t, r));
    return {
      promotionId: t.id,
      isCyberMonday: t.phase.id === CYBER_MONDAY_PHASE_ID,
      percentOff: t.premium.percentOff,
      code: t.premium.paddleDiscountCode,
      endDate: i18n.date(date, {
        month: "long",
        day: "numeric",
      }),
      endDateShort: i18n.date(date, {
        month: "short",
        day: "numeric",
      }),
    };
  }, [r, i18n]);
}
export { ActivePromotionHook };
