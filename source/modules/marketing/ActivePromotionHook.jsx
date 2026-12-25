import { useLingui } from "@lingui/react";
import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import {
  getNextPromotionChangeTime,
  getActivePromotion,
  getPromotionEnd,
  CYBER_MONDAY_PHASE_ID,
} from "./PromotionPricingRules.jsx";
const useLayoutEffect = React.useLayoutEffect;
function useActivePromotion() {
  const { i18n } = useLingui();
  const [startsAt, setStartsAt] = useState(null);
  useLayoutEffect(() => {
    setStartsAt(Date.now());
  }, []);
  useEffect(() => {
    if (startsAt === null) return;
    const nextPromotionChangeTime = getNextPromotionChangeTime(startsAt);
    if (!nextPromotionChangeTime) return;
    const setTimeoutResult = setTimeout(
      () => setStartsAt(Date.now()),
      Math.min(nextPromotionChangeTime - startsAt, 864e5),
    );
    return () => clearTimeout(setTimeoutResult);
  }, [startsAt]);
  return useMemo(() => {
    if (startsAt === null) return null;
    const activePromotion = getActivePromotion(startsAt);
    if (!activePromotion.phase) return null;
    const date = new Date(getPromotionEnd(activePromotion, startsAt));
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
  }, [startsAt, i18n]);
}
export { useActivePromotion };
