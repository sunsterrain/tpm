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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
        <span className="min-w-0" dir="auto">
          <Text as="span" weight="semibold" block>
            <Trans id="XZFk-E" />
          </Text>
          <Text as="span" scale="xs" block className="text-white">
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
          </Text>
        </span>
      </button>
      <button
        type="button"
        data-element-id="upgrade-offer-badge-close"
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
        className="absolute end-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <CloseIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </Stack>
  );
}
