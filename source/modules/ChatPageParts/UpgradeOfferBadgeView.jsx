import { CloseIcon } from "../icons/CloseIcon.jsx";
import {
  useDismissedUpgradeOfferPromotionIDs,
  ChatStorageSection2,
  GemIcon,
} from "../ChatPage.jsx";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
  formatPrice,
} from "../marketing/PromotionPricingRules.jsx";
import { isOwnAppUrl } from "../state/RuntimeEnvironment.jsx";
import { ActivePromotionHook } from "../marketing/ActivePromotionHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { UpgradeOfferBadge } from "../components/layout/UpgradeOfferBadge.jsx";
import { UpgradeOfferBadgeOpen } from "../components/buttons/UpgradeOfferBadgeOpen.jsx";
import { UpgradeOfferBadgeClose } from "../components/buttons/UpgradeOfferBadgeClose.jsx";
export function UpgradeOfferBadgeView({
  hostConfig,
  licenseVerified,
  licensePlan,
  setOpenBuy,
}) {
  let { _: _ } = useLingui(),
    ActivePromotionHookResult = ActivePromotionHook(),
    [flag, setFlag] = React.useState(false),
    [dismissedUpgradeOfferPromotionIDs, setDismissedUpgradeOfferPromotionIDs] =
      useDismissedUpgradeOfferPromotionIDs({});
  React.useEffect(() => {
    setFlag(isOwnAppUrl(window.location.origin));
  }, []);
  let promotionId = ActivePromotionHookResult?.promotionId || null,
    value =
      promotionId && licensePlan
        ? getPromotionUpgradePrice({
            promotion: getActivePromotion(),
            plan: licensePlan,
          })
        : null,
    value2 = ChatStorageSection2.f || hostConfig.hosted || hostConfig.managed,
    isMissing = !!dismissedUpgradeOfferPromotionIDs?.[promotionId];
  if (!(value && true === licenseVerified && flag && !value2 && !isMissing))
    return null;
  let text = `$${formatPrice(value.price)}`;
  return (
    <UpgradeOfferBadge>
      <UpgradeOfferBadgeOpen type="button" onClick={() => setOpenBuy(true)}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25">
          <GemIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0" dir="auto">
          <span className="block font-semibold">
            <Trans id="XZFk-E" />
          </span>
          <span className="block text-xs text-white">
            {ActivePromotionHookResult.isCyberMonday ? (
              <Trans
                id="i0NUMm"
                values={{
                  price: text,
                }}
              />
            ) : (
              <Trans
                id="qjnPvt"
                values={{
                  price: text,
                }}
              />
            )}
          </span>
        </span>
      </UpgradeOfferBadgeOpen>
      <UpgradeOfferBadgeClose
        type="button"
        aria-label={_({
          id: "yz7wBu",
        })}
        data-tooltip-id="global"
        data-tooltip-content={_({
          id: "yz7wBu",
        })}
        onClick={() =>
          setDismissedUpgradeOfferPromotionIDs(
            (previousDismissedUpgradeOfferPromotionIDs) => ({
              ...(previousDismissedUpgradeOfferPromotionIDs || {}),
              [promotionId]: true,
            }),
          )
        }
      >
        <CloseIcon className="h-4 w-4" aria-hidden="true" />
      </UpgradeOfferBadgeClose>
    </UpgradeOfferBadge>
  );
}
