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
export function UpgradeOfferBadgeView({
  hostConfig,
  licenseVerified,
  licensePlan,
  setOpenBuy,
}) {
  let { _: n } = useLingui(),
    i = ActivePromotionHook(),
    [r, l] = React.useState(false),
    [dismissedUpgradeOfferPromotionIDs, setDismissedUpgradeOfferPromotionIDs] =
      useDismissedUpgradeOfferPromotionIDs({});
  React.useEffect(() => {
    l(isOwnAppUrl(window.location.origin));
  }, []);
  let c = i?.promotionId || null,
    u =
      c && licensePlan
        ? getPromotionUpgradePrice({
            promotion: getActivePromotion(),
            plan: licensePlan,
          })
        : null,
    m = ChatStorageSection2.f || hostConfig.hosted || hostConfig.managed,
    x = !!dismissedUpgradeOfferPromotionIDs?.[c];
  if (!(u && true === licenseVerified && r && !m && !x)) return null;
  let p = `$${formatPrice(u.price)}`;
  return (
    <div className="relative p-2" data-element-id="upgrade-offer-badge">
      <button
        type="button"
        data-element-id="upgrade-offer-badge-open"
        onClick={() => setOpenBuy(true)}
        className="flex w-full items-center gap-2 rounded-lg border border-pink-300/70 bg-gradient-to-r from-pink-700 to-red-700 py-2 ps-2 pe-9 text-start text-sm text-white shadow-lg shadow-red-500/25 transition-colors hover:from-pink-800 hover:to-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25">
          <GemIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0" dir="auto">
          <span className="block font-semibold">
            <Trans id="XZFk-E" />
          </span>
          <span className="block text-xs text-white">
            {i.isCyberMonday ? (
              <Trans
                id="i0NUMm"
                values={{
                  price: p,
                }}
              />
            ) : (
              <Trans
                id="qjnPvt"
                values={{
                  price: p,
                }}
              />
            )}
          </span>
        </span>
      </button>
      <button
        type="button"
        data-element-id="upgrade-offer-badge-close"
        aria-label={n({
          id: "yz7wBu",
        })}
        data-tooltip-id="global"
        data-tooltip-content={n({
          id: "yz7wBu",
        })}
        onClick={() =>
          setDismissedUpgradeOfferPromotionIDs((e) => ({
            ...(e || {}),
            [c]: true,
          }))
        }
        className="absolute end-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <CloseIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
