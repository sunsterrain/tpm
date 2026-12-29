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
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { IS_SELF_HOSTED_BUILD } from "../../services/storage/ChatStorage.ts";
import { OfferIconBadge } from "../../shared/ui/text/OfferIconBadge.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { HostConfig } from "../../shared/types";

function UpgradeOfferBadgeOpenButton(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

function UpgradeOfferBadgeCloseButton(props: ButtonProps) {
  return (
    <Button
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
  const { _ } = useLingui();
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
    <Stack position="relative" padding="2" data-element-id="upgrade-offer-badge">
      <UpgradeOfferBadgeOpenButton
        type="button"
        data-element-id="upgrade-offer-badge-open"
        onClick={() => setOpenBuy(true)}
      >
        <OfferIconBadge rounded="lg">
          <GemIcon size="5" aria-hidden="true" />
        </OfferIconBadge>
        <Text minZero dir="auto">
          <Text block weight="semibold">
            <Trans id="XZFk-E" /* Upgrade to Premium */ />
          </Text>
          <Text block scale="xs" tone="white">
            {activePromotion!.isCyberMonday ? (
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
        {...tooltip(
          _({
            id: "yz7wBu" /* Close */,
          }),
        )}
        onClick={() =>
          setDismissedUpgradeOfferPromotionIDs((previousDismissedUpgradeOfferPromotionIDs) => ({
            ...(previousDismissedUpgradeOfferPromotionIDs || {}),
            [promotionId as string]: true,
          }))
        }
      >
        <CloseIcon size="4" aria-hidden="true" />
      </UpgradeOfferBadgeCloseButton>
    </Stack>
  );
}
