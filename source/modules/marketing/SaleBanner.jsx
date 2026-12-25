import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { useLocalizedPath } from "../state/SiteLocationContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { SaleCouponButton, CouponCodeCopyButton } from "./SaleCouponButton.jsx";
import { useActivePromotion } from "./ActivePromotionHook.jsx";
import { useLayoutEffect, useState } from "react";
import {
  getSaleBannerDismissedKey,
  BUY_PATH,
} from "../i18n/MarketingRouteCatalog.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
const text = "--sale-banner-height";
function SaleBanner() {
  const { _ } = useLingui();
  const campaign = useActivePromotion();
  const localizedPath = useLocalizedPath();
  const saleBannerDismissedKey = campaign
    ? getSaleBannerDismissedKey(campaign.promotionId)
    : null;
  const [state, setState] = useState(null);
  useLayoutEffect(() => {
    if (saleBannerDismissedKey) {
      setState({
        key: saleBannerDismissedKey,
        dismissed: ((storageKey) => {
          try {
            return window.localStorage.getItem(storageKey) === "1";
          } catch (error) {
            return false;
          }
        })(saleBannerDismissedKey),
      });
    }
  }, [saleBannerDismissedKey]);
  const isMissing =
    !!saleBannerDismissedKey &&
    state?.key === saleBannerDismissedKey &&
    !state.dismissed;
  useLayoutEffect(() => {
    if (!isMissing) return;
    const style = document.documentElement.style;
    style.setProperty(text, "2.25rem");
    return () => style.removeProperty(text);
  }, [isMissing]);
  if (!isMissing) return null;
  const { percentOff, code, endDate, endDateShort } = campaign;
  return (
    <div
      role="region"
      aria-label={_({
        id: "yHdbuH" /* Sale */,
      })}
      data-element-id="marketing-sale-banner-panel"
      className="sticky top-0 z-[60] flex h-9 items-center bg-gradient-to-r from-pink-500 to-red-600 text-white"
    >
      <Row
        grow
        minZero
        textSize="xs"
        gapX="2"
        gapXSm="2.5"
        overflow="hidden"
        className="[justify-content:safe_center] whitespace-nowrap ps-3 sm:ps-10 sm:text-sm"
      >
        <a
          href={localizedPath(BUY_PATH)}
          dir="auto"
          data-element-id="marketing-sale-banner-offer-link"
          className="font-bold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">{"🎉 "}</span>
          <Text hidden className="sm:inline">
            <SaleCouponButton campaign={campaign} />
            {" ·"}{" "}
          </Text>
          <Trans
            id="h6P_DK"
            /* {percentOff}% off Premium */ values={{
              percentOff,
            }}
          />
        </a>
        <span aria-hidden="true">·</span>
        <Text layout="inlineFlex" className="items-center" gap="1.5">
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
        <a
          href={localizedPath(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
          className="hidden items-center gap-1 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
        >
          <Trans id="ADdmVT" /* Get the deal */ />
          <ArrowRightIcon className="h-3 w-3" />
        </a>
      </Row>
      <button
        type="button"
        onClick={() => {
          try {
            window.localStorage.setItem(saleBannerDismissedKey, "1");
          } catch (error) {
            console.error(error);
          }
          setState({
            key: saleBannerDismissedKey,
            dismissed: true,
          });
        }}
        aria-label={_({
          id: "1QfxQT" /* Dismiss */,
        })}
        data-element-id="marketing-sale-banner-dismiss-button"
        className="me-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/90 hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:me-2"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
const SaleBannerApi = {
  default: SaleBanner,
};
export { SaleBannerApi };
