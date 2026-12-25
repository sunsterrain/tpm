import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useDismissedUpgradeOfferPromotionIDs, GemIcon } from "../ChatPage.jsx";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
  formatPrice,
} from "../marketing/PromotionPricingRules.jsx";
import { isOwnAppUrl } from "../state/RuntimeEnvironment.jsx";
import { useActivePromotion } from "../marketing/ActivePromotionHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { IS_SELF_HOSTED_BUILD } from "../ChatStorage.jsx";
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
      <button
        type="button"
        data-element-id="upgrade-offer-badge-open"
        onClick={() => setOpenBuy(true)}
        className="flex w-full items-center gap-2 rounded-lg border border-pink-300/70 bg-gradient-to-r from-pink-700 to-red-700 py-2 ps-2 pe-9 text-start text-sm text-white shadow-lg shadow-red-500/25 transition-colors hover:from-pink-800 hover:to-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25">
          <GemIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <Text minZero dir="auto">
          <Text block weight="semibold">
            <Trans id="XZFk-E" /* Upgrade to Premium */ />
          </Text>
          <Text block scale="xs" className="text-white">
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
      </button>
      <button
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
        className="absolute end-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <CloseIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </Stack>
  );
}
