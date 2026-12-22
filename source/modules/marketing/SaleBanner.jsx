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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
let SaleBannerApi;
let text = "--sale-banner-height";
function SaleBanner() {
  let { _: _ } = useLingui(),
    campaign = ActivePromotionHook(),
    localizedPath = useLocalizedPath(),
    value = campaign ? getSaleBannerDismissedKey(campaign.promotionId) : null,
    [state, setState] = React.useState(null);
  React.useLayoutEffect(() => {
    value &&
      setState({
        key: value,
        dismissed: ((value2) => {
          try {
            return window.localStorage.getItem(value2) === "1";
          } catch (error) {
            return false;
          }
        })(value),
      });
  }, [value]);
  let isMissing = !!value && state?.key === value && !state.dismissed;
  React.useLayoutEffect(() => {
    if (!isMissing) return;
    let style = document.documentElement.style;
    style.setProperty(text, "2.25rem");
    return () => style.removeProperty(text);
  }, [isMissing]);
  if (!isMissing) return null;
  let { percentOff, code, endDate, endDateShort } = campaign;
  return (
    <div
      role="region"
      aria-label={_({
        id: "yHdbuH",
      })}
      data-element-id="marketing-sale-banner-panel"
      className="sticky top-0 z-[60] flex h-9 items-center bg-gradient-to-r from-pink-500 to-red-600 text-white"
    >
      <Stack
        layout="row"
        align="center"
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
            values={{
              percentOff,
            }}
          />
        </a>
        <span aria-hidden="true">·</span>
        <Text layout="inlineFlex" className="items-center" gap="1.5">
          <Text hidden className="lg:inline">
            <Trans id="G5u0JQ" />
          </Text>
          <CouponCodeCopyButton code={code} />
        </Text>
        <span className="hidden text-white/90 md:inline">
          <span aria-hidden="true">{"· "}</span>
          <Text hidden className="lg:inline">
            <Trans
              id="Q-niJN"
              values={{
                endDate,
              }}
            />
          </Text>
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
          href={localizedPath(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
          className="hidden items-center gap-1 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
        >
          <Trans id="ADdmVT" />
          <ArrowRightIcon className="h-3 w-3" />
        </a>
      </Stack>
      <button
        type="button"
        onClick={() => {
          try {
            window.localStorage.setItem(value, "1");
          } catch (error) {
            console.error(error);
          }
          setState({
            key: value,
            dismissed: true,
          });
        }}
        aria-label={_({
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
