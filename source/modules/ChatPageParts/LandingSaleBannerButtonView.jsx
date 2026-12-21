import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import "../ChatPage.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { ActivePromotionHook } from "../marketing/ActivePromotionHook.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export const LandingSaleBannerButtonView = ({ onClick }) => {
  let t = ActivePromotionHook(),
    { percentOff, endDate } = t || {},
    [n, i] = React.useState(false),
    divRef = React.useRef(null);
  React.useEffect(() => {
    let e = new IntersectionObserver(
      ([e]) => {
        i(!e.isIntersecting);
      },
      {
        threshold: [1],
      },
    );
    divRef.current && e.observe(divRef.current);
    return () => e.disconnect();
  }, []);
  return (
    <ReactJsxRuntime.Fragment>
      <div
        ref={divRef}
        className="absolute top-0 h-[1px] w-full pointer-events-none opacity-0"
      />
      <div
        data-element-id="landing-sale-banner-button"
        onClick={onClick}
        className={joinClassNames(
          "sticky top-0 text-white px-4 py-2.5 text-center text-sm font-bold cursor-pointer z-[100] flex items-center justify-center gap-2",
          t ? "bg-gradient-to-r from-pink-500 to-red-600" : "bg-red-700",
          n ? "" : "rounded-t-2xl",
        )}
      >
        {t ? (
          <span className="whitespace-nowrap">
            <span aria-hidden="true">{"🎉 "}</span>
            <SaleCouponButton campaign={t} />
            {" ·"}{" "}
            <Trans
              id="h6P_DK"
              values={{
                percentOff,
              }}
            />
            <span className="hidden font-semibold text-white/90 sm:inline">
              {" "}
              <span aria-hidden="true">·</span>{" "}
              <Trans
                id="Q-niJN"
                values={{
                  endDate,
                }}
              />
            </span>
          </span>
        ) : (
          <span>
            <Trans
              id="l7IogV"
              components={{
                0: <span />,
                1: (
                  <span className="mx-1 text-white px-1 py-0.5 bg-red-600/90 rounded-lg" />
                ),
                2: <span className="inline-block" />,
              }}
            />
          </span>
        )}
        <ArrowRightIcon className="w-4 h-4" />
      </div>
    </ReactJsxRuntime.Fragment>
  );
};
