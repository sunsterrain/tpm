import { tooltip } from "../../shared/ui/tooltip.ts";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { GemIcon } from "../../shared/icons/GemIcon.tsx";
import { useDismissedUpgradeOfferPromotionIDs } from "./accountPreferences.ts";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
  formatPrice,
} from "../marketing/PromotionPricingRules.ts";
import { isOwnAppUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { useActivePromotion } from "../marketing/useActivePromotion.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";

import { IS_SELF_HOSTED_BUILD } from "../../services/storage/ChatStorage.ts";
import { OfferIconBadge } from "../../shared/ui/text/OfferIconBadge.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import type { HostConfig } from "../../shared/types";

function UpgradeOfferBadgeOpenButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center rounded-lg gap-2 w-full transition-colors text-sm py-2 text-start border focus-visible:outline-offset-2 focus-visible:outline text-white shadow-lg ps-2 pe-9 focus-visible:outline-white focus-visible:outline-2 border-pink-300/70 bg-gradient-to-r from-pink-700 to-red-700 shadow-red-500/25 hover:from-pink-800 hover:to-red-800"
      {...props}
    />
  );
}

function UpgradeOfferBadgeCloseButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center justify-center h-7 w-7 top-1/2 -translate-y-1/2 rounded-md transition-colors absolute focus-visible:outline text-white/80 focus-visible:outline-white focus-visible:outline-2 hover:text-white end-3 hover:bg-white/15"
      {...props}
    />
  );
}

interface UpgradeOfferBadgeProps {
  hostConfig: HostConfig;
  licenseVerified: boolean | null | undefined;
  licensePlan: any;
  setOpenBuy: (value: boolean) => void;
}

export function UpgradeOfferBadge({
  hostConfig,
  licenseVerified,
  licensePlan,
  setOpenBuy,
}: UpgradeOfferBadgeProps) {
  const { _: translate } = useLingui();
  const activePromotion = useActivePromotion();
  const [isOwnApp, setIsOwnApp] = useState(false);
  const [dismissedUpgradeOfferPromotionIDs, setDismissedUpgradeOfferPromotionIDs] =
    useDismissedUpgradeOfferPromotionIDs({});
  useEffect(() => {
    setIsOwnApp(isOwnAppUrl(window.location.origin));
  }, []);
  const promotionId = activePromotion?.promotionId || null;
  const promotionUpgradePrice =
    promotionId && licensePlan
      ? getPromotionUpgradePrice({
          promotion: getActivePromotion(),
          plan: licensePlan,
        })
      : null;
  const hosted = IS_SELF_HOSTED_BUILD || hostConfig.hosted || hostConfig.managed;
  const isOfferDismissed = !!dismissedUpgradeOfferPromotionIDs?.[promotionId!];
  if (
    !(promotionUpgradePrice && licenseVerified === true && isOwnApp && !hosted && !isOfferDismissed)
  )
    return null;
  const price = `$${formatPrice(promotionUpgradePrice.price)}`;
  return (
    <div className="relative p-2" data-element-id="upgrade-offer-badge">
      <UpgradeOfferBadgeOpenButton
        type="button"
        data-element-id="upgrade-offer-badge-open"
        onClick={() => setOpenBuy(true)}
      >
        <OfferIconBadge className="rounded-lg">
          <GemIcon className="w-5 h-5" aria-hidden="true" />
        </OfferIconBadge>
        <span className="min-w-0" dir="auto">
          <span className="block font-semibold">
            <Trans id="Upgrade to Premium" />
          </span>
          <span className="block text-xs text-white">
            {activePromotion!.isCyberMonday ? (
              <Trans
                id="Cyber Monday price: {price}"
                values={{
                  price,
                }}
              />
            ) : (
              <Trans
                id="Black Friday price: {price}"
                values={{
                  price,
                }}
              />
            )}
          </span>
        </span>
      </UpgradeOfferBadgeOpenButton>
      <UpgradeOfferBadgeCloseButton
        type="button"
        data-element-id="upgrade-offer-badge-close"
        aria-label={translate("Close")}
        {...tooltip(translate("Close"))}
        onClick={() =>
          setDismissedUpgradeOfferPromotionIDs((previousDismissedUpgradeOfferPromotionIDs) => ({
            ...(previousDismissedUpgradeOfferPromotionIDs || {}),
            [promotionId as string]: true,
          }))
        }
      >
        <CloseIcon className="w-4 h-4" aria-hidden="true" />
      </UpgradeOfferBadgeCloseButton>
    </div>
  );
}
