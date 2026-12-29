import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { useLocalizedPath } from "../../application/SiteLocationContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { SaleCouponButton, CouponCodeCopyButton } from "./SaleCouponButton.tsx";
import { useActivePromotion } from "./useActivePromotion.ts";
import { useLayoutEffect, useState, type ComponentProps } from "react";
import { getSaleBannerDismissedKey, BUY_PATH } from "../../i18n/MarketingRouteCatalog.ts";

import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function MarketingSaleBannerPanel(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center sticky text-white z-[60] top-0 h-9 bg-gradient-to-r from-pink-500 to-red-600"
      {...props}
    />
  );
}

function OffPremiumRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center flex-1 min-w-0 text-xs gap-x-2 sm:gap-x-2.5 overflow-hidden ps-3 whitespace-nowrap [justify-content:safe_center] sm:ps-10 sm:text-sm"
      {...props}
    />
  );
}

function MarketingSaleBannerCtaLink(props: ComponentProps<"a">) {
  return (
    <a
      className="text-red-600 text-xs font-semibold gap-1 rounded-md px-2 py-0.5 hidden bg-white items-center hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
      {...props}
    />
  );
}

function MarketingSaleBannerDismissButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center justify-center h-7 w-7 rounded-md shrink-0 focus-visible:outline me-1 focus-visible:outline-white focus-visible:outline-2 hover:text-white text-white/90 hover:bg-white/15 sm:me-2"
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
  const { _: translate } = useLingui();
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
      aria-label={translate("Sale")}
      data-element-id="marketing-sale-banner-panel"
    >
      <OffPremiumRow>
        <a
          className="font-bold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          href={localizedPath(BUY_PATH)}
          dir="auto"
          data-element-id="marketing-sale-banner-offer-link"
        >
          <span aria-hidden="true">{"🎉 "}</span>
          <span className="hidden sm:inline">
            <SaleCouponButton campaign={campaign} />
            {" ·"}{" "}
          </span>
          <Trans
            id="{percentOff}% off Premium"
            values={{
              percentOff,
            }}
          />
        </a>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="hidden lg:inline">
            <Trans id="Use code" />
          </span>
          <CouponCodeCopyButton code={code} />
        </span>
        <span className="hidden md:inline text-white/90">
          <span aria-hidden="true">{"· "}</span>
          <span className="hidden lg:inline">
            <Trans
              id="Ends {endDate}"
              values={{
                endDate,
              }}
            />
          </span>
          <span className="lg:hidden">
            <Trans
              id="Ends {endDateShort}"
              values={{
                endDateShort,
              }}
            />
          </span>
        </span>
        <MarketingSaleBannerCtaLink
          href={localizedPath(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
        >
          <Trans id="Get the deal" />
          <ArrowRightIcon className="w-3 h-3" />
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
        aria-label={translate("Dismiss")}
        data-element-id="marketing-sale-banner-dismiss-button"
      >
        <CloseIcon className="w-4 h-4" />
      </MarketingSaleBannerDismissButton>
    </MarketingSaleBannerPanel>
  );
}

export const SaleBannerApi = {
  default: SaleBanner,
};
