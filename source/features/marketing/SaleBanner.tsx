import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { useLocalizedPath } from "../../application/SiteLocationContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { SaleCouponButton, CouponCodeCopyButton } from "./SaleCouponButton.tsx";
import { useActivePromotion } from "./useActivePromotion.ts";
import { useLayoutEffect, useState } from "react";
import { getSaleBannerDismissedKey, BUY_PATH } from "../../i18n/MarketingRouteCatalog.ts";
import { Text } from "../../shared/ui/Text.tsx";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function MarketingSaleBannerPanel(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      position="sticky"
      tone="white"
      layer="60"
      insetTo="top"
      h="9"
      className="bg-gradient-to-r from-pink-500 to-red-600"
      {...props}
    />
  );
}

function OffPremiumRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      grow
      minZero
      textSize="xs"
      gapX="2"
      gapXSm="2.5"
      overflow="hidden"
      ps="3"
      nowrap
      className="[justify-content:safe_center] sm:ps-10 sm:text-sm"
      {...props}
    />
  );
}

function MarketingSaleBannerOfferLink(props: TextProps) {
  return (
    <Anchor
      weight="bold"
      underlineOnHover
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      {...props}
    />
  );
}

function MarketingSaleBannerCtaLink(props: TextProps) {
  return (
    <Anchor
      tone="red"
      scale="xs"
      weight="semibold"
      gap="1"
      rounded="md"
      px="2"
      py="0.5"
      hidden
      fill="white"
      alignItems="center"
      className="hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
      {...props}
    />
  );
}

function MarketingSaleBannerDismissButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      box="7"
      rounded="md"
      noShrink
      ring
      me="1"
      outlineColor="white"
      outlineWidth="2"
      hoverTone="white"
      className="text-white/90 hover:bg-white/15 sm:me-2"
      {...props}
    />
  );
}

const BANNER_HEIGHT_VARIABLE = "--sale-banner-height";
function isSaleBannerDismissed(storageKey: string) {
  try {
    return window.localStorage.getItem(storageKey) === "1";
  } catch (error) {
    return false;
  }
}

function SaleBanner() {
  const { _ } = useLingui();
  const campaign: any = useActivePromotion();
  const localizedPath = useLocalizedPath();
  const saleBannerDismissedKey = campaign ? getSaleBannerDismissedKey(campaign.promotionId) : null;
  const [dismissal, setDismissal] = useState<{ key: string; dismissed: boolean } | null>(null);
  useLayoutEffect(() => {
    if (saleBannerDismissedKey) {
      setDismissal({
        key: saleBannerDismissedKey,
        dismissed: isSaleBannerDismissed(saleBannerDismissedKey),
      });
    }
  }, [saleBannerDismissedKey]);
  const isBannerDismissed =
    !!saleBannerDismissedKey && dismissal?.key === saleBannerDismissedKey && !dismissal.dismissed;
  useLayoutEffect((): any => {
    if (!isBannerDismissed) return;
    const style = document.documentElement.style;
    style.setProperty(BANNER_HEIGHT_VARIABLE, "2.25rem");
    return () => style.removeProperty(BANNER_HEIGHT_VARIABLE);
  }, [isBannerDismissed]);
  if (!isBannerDismissed) return null;
  const { percentOff, code, endDate, endDateShort } = campaign;
  return (
    <MarketingSaleBannerPanel
      role="region"
      aria-label={_({
        id: "yHdbuH" /* Sale */,
      })}
      data-element-id="marketing-sale-banner-panel"
    >
      <OffPremiumRow>
        <MarketingSaleBannerOfferLink
          href={localizedPath(BUY_PATH)}
          dir="auto"
          data-element-id="marketing-sale-banner-offer-link"
        >
          <span aria-hidden="true">{"🎉 "}</span>
          <Text hidden from="smallInline">
            <SaleCouponButton campaign={campaign} />
            {" ·"}{" "}
          </Text>
          <Trans
            id="h6P_DK"
            /* {percentOff}% off Premium */ values={{
              percentOff,
            }}
          />
        </MarketingSaleBannerOfferLink>
        <span aria-hidden="true">·</span>
        <Text layout="inlineFlex" alignItems="center" gap="1.5">
          <Text hidden displayLg="inline">
            <Trans id="G5u0JQ" /* Use code */ />
          </Text>
          <CouponCodeCopyButton code={code} />
        </Text>
        <Text hidden displayMd="inline" className="text-white/90">
          <span aria-hidden="true">{"· "}</span>
          <Text hidden displayLg="inline">
            <Trans
              id="Q-niJN"
              /* Ends {endDate} */ values={{
                endDate,
              }}
            />
          </Text>
          <Text displayLg="hidden">
            <Trans
              id="Z2PtAw"
              /* Ends {endDateShort} */ values={{
                endDateShort,
              }}
            />
          </Text>
        </Text>
        <MarketingSaleBannerCtaLink
          href={localizedPath(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
        >
          <Trans id="ADdmVT" /* Get the deal */ />
          <ArrowRightIcon size="3" />
        </MarketingSaleBannerCtaLink>
      </OffPremiumRow>
      <MarketingSaleBannerDismissButton
        type="button"
        onClick={() => {
          try {
            window.localStorage.setItem(saleBannerDismissedKey, "1");
          } catch (error) {
            console.error(error);
          }
          setDismissal({
            key: saleBannerDismissedKey,
            dismissed: true,
          });
        }}
        aria-label={_({
          id: "1QfxQT" /* Dismiss */,
        })}
        data-element-id="marketing-sale-banner-dismiss-button"
      >
        <CloseIcon size="4" />
      </MarketingSaleBannerDismissButton>
    </MarketingSaleBannerPanel>
  );
}

export const SaleBannerApi = {
  default: SaleBanner,
};
