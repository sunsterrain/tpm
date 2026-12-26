import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { useLocalizedPath } from "../../application/SiteLocationContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { SaleCouponButton, CouponCodeCopyButton } from "./SaleCouponButton.jsx";
import { useActivePromotion } from "./useActivePromotion.js";
import { useLayoutEffect, useState } from "react";
import {
  getSaleBannerDismissedKey,
  BUY_PATH,
} from "../../i18n/MarketingRouteCatalog.js";
import { Text } from "../../shared/ui/Text.jsx";
import {
  MarketingSaleBannerCtaLink,
  MarketingSaleBannerDismissButton,
  MarketingSaleBannerOfferLink,
  MarketingSaleBannerPanel,
  OffPremiumRow,
} from "./SaleBannerElements.jsx";

const BANNER_HEIGHT_VARIABLE = "--sale-banner-height";
function isSaleBannerDismissed(storageKey) {
  try {
    return window.localStorage.getItem(storageKey) === "1";
  } catch (error) {
    return false;
  }
}

function SaleBanner() {
  const { _ } = useLingui();
  const campaign = useActivePromotion();
  const localizedPath = useLocalizedPath();
  const saleBannerDismissedKey = campaign
    ? getSaleBannerDismissedKey(campaign.promotionId)
    : null;
  const [dismissal, setDismissal] = useState(null);
  useLayoutEffect(() => {
    if (saleBannerDismissedKey) {
      setDismissal({
        key: saleBannerDismissedKey,
        dismissed: isSaleBannerDismissed(saleBannerDismissedKey),
      });
    }
  }, [saleBannerDismissedKey]);
  const isBannerDismissed =
    !!saleBannerDismissedKey &&
    dismissal?.key === saleBannerDismissedKey &&
    !dismissal.dismissed;
  useLayoutEffect(() => {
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
          <Text hidden className="lg:inline">
            <Trans id="G5u0JQ" /* Use code */ />
          </Text>
          <CouponCodeCopyButton code={code} />
        </Text>
        <span className="hidden text-white/90 md:inline">
          <span aria-hidden="true">{"· "}</span>
          <Text hidden className="lg:inline">
            <Trans
              id="Q-niJN"
              /* Ends {endDate} */ values={{
                endDate,
              }}
            />
          </Text>
          <span className="lg:hidden">
            <Trans
              id="Z2PtAw"
              /* Ends {endDateShort} */ values={{
                endDateShort,
              }}
            />
          </span>
        </span>
        <MarketingSaleBannerCtaLink
          href={localizedPath(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
        >
          <Trans id="ADdmVT" /* Get the deal */ />
          <ArrowRightIcon className="h-3 w-3" />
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
        <CloseIcon className="h-4 w-4" />
      </MarketingSaleBannerDismissButton>
    </MarketingSaleBannerPanel>
  );
}

export const SaleBannerApi = {
  default: SaleBanner,
};
