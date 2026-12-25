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
import { Button } from "../components/ui/Button.jsx";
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
      <Button
        type="button"
        data-element-id="upgrade-offer-badge-open"
        onClick={() => setOpenBuy(true)}
        layout="row"
        rounded="lg"
        gap="2"
        fullWidth
        transition="colors"
        scale="sm"
        padding="y2"
        align="start"
        border
        outlineOffset
        ring
        tone="white"
        shadow="lg"
        ps="2"
        pe="9"
        outlineColor="white"
        outlineWidth="2"
        className="border-pink-300/70 bg-gradient-to-r from-pink-700 to-red-700 shadow-red-500/25 hover:from-pink-800 hover:to-red-800"
      >
        <Text
          layout="row"
          box="8"
          noShrink
          rounded="lg"
          justify="center"
          className="bg-white/15 ring-1 ring-white/25"
        >
          <GemIcon className="h-5 w-5" aria-hidden="true" />
        </Text>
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
      </Button>
      <Button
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
        layout="rowCenter"
        box="7"
        insetTo="middle"
        rounded="md"
        transition="colors"
        position="absolute"
        ring
        tone="whiteSoft"
        outlineColor="white"
        outlineWidth="2"
        hoverTone="white"
        className="end-3 hover:bg-white/15"
      >
        <CloseIcon className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Stack>
  );
}
