import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { useLocalizedPath } from "../../application/SiteLocationContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { SaleCouponButton, CouponCodeCopyButton } from "./SaleCouponButton.tsx";
import { useActivePromotion } from "./useActivePromotion.ts";
import { useLayoutEffect, useState } from "react";
import { getSaleBannerDismissedKey, BUY_PATH } from "../../i18n/MarketingRouteCatalog.ts";
import { Text } from "../../shared/ui/Text.tsx";
import {
  MarketingSaleBannerCtaLink,
  MarketingSaleBannerDismissButton,
  MarketingSaleBannerOfferLink,
  MarketingSaleBannerPanel,
  OffPremiumRow,
} from "./SaleBannerElements.tsx";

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
