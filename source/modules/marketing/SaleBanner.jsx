import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import "react/jsx-runtime";
import { useLocalizedPath } from "../state/SiteLocationContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { SaleCouponButton } from "./SaleCouponButton.jsx";
import { CouponCodeCopyButton } from "./SaleCouponButton.jsx";
import { ActivePromotionHook } from "./ActivePromotionHook.jsx";
import * as React from "react";
import {
  getSaleBannerDismissedKey,
  BUY_PATH,
} from "../i18n/MarketingRouteCatalog.jsx";
let SaleBannerApi;
let c = "--sale-banner-height";
function SaleBanner() {
  let { _: e } = useLingui(),
    f = ActivePromotionHook(),
    h = useLocalizedPath(),
    m = f ? getSaleBannerDismissedKey(f.promotionId) : null,
    [p, x] = React.useState(null);
  React.useLayoutEffect(() => {
    m &&
      x({
        key: m,
        dismissed: ((e) => {
          try {
            return "1" === window.localStorage.getItem(e);
          } catch (error) {
            return false;
          }
        })(m),
      });
  }, [m]);
  let g = !!m && p?.key === m && !p.dismissed;
  React.useLayoutEffect(() => {
    if (!g) return;
    let style = document.documentElement.style;
    style.setProperty(c, "2.25rem");
    return () => style.removeProperty(c);
  }, [g]);
  if (!g) return null;
  let { percentOff, code, endDate, endDateShort } = f;
  return (
    <div
      role="region"
      aria-label={e({
        id: "yHdbuH",
      })}
      data-element-id="marketing-sale-banner-panel"
      className="sticky top-0 z-[60] flex h-9 items-center bg-gradient-to-r from-pink-500 to-red-600 text-white"
    >
      <div className="flex min-w-0 flex-1 items-center [justify-content:safe_center] overflow-hidden gap-x-2 whitespace-nowrap ps-3 text-xs sm:gap-x-2.5 sm:ps-10 sm:text-sm">
        <a
          href={h(BUY_PATH)}
          dir="auto"
          data-element-id="marketing-sale-banner-offer-link"
          className="font-bold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">{"🎉 "}</span>
          <span className="hidden sm:inline">
            <SaleCouponButton campaign={f} />
            {" ·"}{" "}
          </span>
          <Trans
            id="h6P_DK"
            values={{
              percentOff,
            }}
          />
        </a>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="hidden lg:inline">
            <Trans id="G5u0JQ" />
          </span>
          <CouponCodeCopyButton code={code} />
        </span>
        <span className="hidden text-white/90 md:inline">
          <span aria-hidden="true">{"· "}</span>
          <span className="hidden lg:inline">
            <Trans
              id="Q-niJN"
              values={{
                endDate,
              }}
            />
          </span>
          <span className="lg:hidden">
            <Trans
              id="Z2PtAw"
              values={{
                endDateShort,
              }}
            />
          </span>
        </span>
        <a
          href={h(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
          className="hidden items-center gap-1 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
        >
          <Trans id="ADdmVT" />
          <ArrowRightIcon className="h-3 w-3" />
        </a>
      </div>
      <button
        type="button"
        onClick={() => {
          try {
            window.localStorage.setItem(m, "1");
          } catch (error) {
            console.error(error);
          }
          x({
            key: m,
            dismissed: true,
          });
        }}
        aria-label={e({
          id: "1QfxQT",
        })}
        data-element-id="marketing-sale-banner-dismiss-button"
        className="me-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/90 hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:me-2"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
SaleBannerApi = {
  default: SaleBanner,
};
export { SaleBannerApi };
