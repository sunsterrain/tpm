import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { GemIcon } from "../../shared/icons/GemIcon.jsx";
import { useDismissedUpgradeOfferPromotionIDs } from "./accountPreferences.js";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
  formatPrice,
} from "../marketing/PromotionPricingRules.js";
import { isOwnAppUrl } from "../../services/browser/RuntimeEnvironment.js";
import { useActivePromotion } from "../marketing/useActivePromotion.js";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { IS_SELF_HOSTED_BUILD } from "../../services/storage/ChatStorage.jsx";
import { OfferIconBadge } from "../../shared/ui/text/OfferIconBadge.jsx";
import {
  UpgradeOfferBadgeCloseButton,
  UpgradeOfferBadgeOpenButton,
} from "./UpgradeOfferBadgeElements.jsx";

export function UpgradeOfferBadge({
  hostConfig,
  licenseVerified,
  licensePlan,
  setOpenBuy,
}) {
  const { _ } = useLingui();
  const ActivePromotionHookResult = useActivePromotion();
  const [isOwnApp, setIsOwnApp] = useState(false);
  const [
    dismissedUpgradeOfferPromotionIDs,
    setDismissedUpgradeOfferPromotionIDs,
  ] = useDismissedUpgradeOfferPromotionIDs({});
  useEffect(() => {
    setIsOwnApp(isOwnAppUrl(window.location.origin));
  }, []);
  const promotionId = ActivePromotionHookResult?.promotionId || null;
  const promotionUpgradePrice =
    promotionId && licensePlan
      ? getPromotionUpgradePrice({
          promotion: getActivePromotion(),
          plan: licensePlan,
        })
      : null;
  const hosted =
    IS_SELF_HOSTED_BUILD || hostConfig.hosted || hostConfig.managed;
  const isMissing = !!dismissedUpgradeOfferPromotionIDs?.[promotionId];
  if (
    !(
      promotionUpgradePrice &&
      licenseVerified === true &&
      isOwnApp &&
      !hosted &&
      !isMissing
    )
  )
    return null;
  const price = `$${formatPrice(promotionUpgradePrice.price)}`;
  return (
    <Stack
      position="relative"
      padding="2"
      data-element-id="upgrade-offer-badge"
    >
      <UpgradeOfferBadgeOpenButton
        type="button"
        data-element-id="upgrade-offer-badge-open"
        onClick={() => setOpenBuy(true)}
      >
        <OfferIconBadge rounded="lg">
          <GemIcon className="h-5 w-5" aria-hidden="true" />
        </OfferIconBadge>
        <Text minZero dir="auto">
          <Text block weight="semibold">
            <Trans id="XZFk-E" /* Upgrade to Premium */ />
          </Text>
          <Text block scale="xs" tone="white">
            {ActivePromotionHookResult.isCyberMonday ? (
              <Trans
                id="i0NUMm"
                /* Cyber Monday price: {price} */ values={{
                  price,
                }}
              />
            ) : (
              <Trans
                id="qjnPvt"
                /* Black Friday price: {price} */ values={{
                  price,
                }}
              />
            )}
          </Text>
        </Text>
      </UpgradeOfferBadgeOpenButton>
      <UpgradeOfferBadgeCloseButton
        type="button"
        data-element-id="upgrade-offer-badge-close"
        aria-label={_({
          id: "yz7wBu" /* Close */,
        })}
        data-tooltip-id="global"
        data-tooltip-content={_({
          id: "yz7wBu" /* Close */,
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
      </UpgradeOfferBadgeCloseButton>
    </Stack>
  );
}
