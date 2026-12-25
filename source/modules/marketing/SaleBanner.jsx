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
import { Anchor } from "../components/ui/Anchor.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
    <Stack
      role="region"
      aria-label={_({
        id: "yHdbuH" /* Sale */,
      })}
      data-element-id="marketing-sale-banner-panel"
      layout="row"
      align="center"
      position="sticky"
      tone="white"
      layer="60"
      insetTo="top"
      h="9"
      className="bg-gradient-to-r from-pink-500 to-red-600"
    >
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
      >
        <Anchor
          href={localizedPath(BUY_PATH)}
          dir="auto"
          data-element-id="marketing-sale-banner-offer-link"
          weight="bold"
          underlineOnHover
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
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
        </Anchor>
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
        <Anchor
          href={localizedPath(BUY_PATH)}
          data-element-id="marketing-sale-banner-cta-link"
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
        >
          <Trans id="ADdmVT" /* Get the deal */ />
          <ArrowRightIcon className="h-3 w-3" />
        </Anchor>
      </Row>
      <Button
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
      >
        <CloseIcon className="h-4 w-4" />
      </Button>
    </Stack>
  );
}
const SaleBannerApi = {
  default: SaleBanner,
};
export { SaleBannerApi };
