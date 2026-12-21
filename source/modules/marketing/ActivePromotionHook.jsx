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
    [state, setState] = React.useState(null);
  useLayoutEffect(() => {
    setState(Date.now());
  }, []);
  React.useEffect(() => {
    if (null === state) return;
    let nextPromotionChangeTime = getNextPromotionChangeTime(state);
    if (!nextPromotionChangeTime) return;
    let setTimeoutResult = setTimeout(
      () => setState(Date.now()),
      Math.min(nextPromotionChangeTime - state, 864e5),
    );
    return () => clearTimeout(setTimeoutResult);
  }, [state]);
  return React.useMemo(() => {
    if (null === state) return null;
    let activePromotion = getActivePromotion(state);
    if (!activePromotion.phase) return null;
    let date = new Date(getPromotionEnd(activePromotion, state));
    return {
      promotionId: activePromotion.id,
      isCyberMonday: activePromotion.phase.id === CYBER_MONDAY_PHASE_ID,
      percentOff: activePromotion.premium.percentOff,
      code: activePromotion.premium.paddleDiscountCode,
      endDate: i18n.date(date, {
        month: "long",
        day: "numeric",
      }),
      endDateShort: i18n.date(date, {
        month: "short",
        day: "numeric",
      }),
    };
  }, [state, i18n]);
}
export { ActivePromotionHook };
