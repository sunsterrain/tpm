import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ActivePromotionHookApi, ChatUtilitiesApi, SaleCouponButtonApi, Translation, ArrowRightIconApi } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export const LandingSaleBannerButtonView = ({
  onClick
}) => {
  let t = (0, ActivePromotionHookApi.f)(),
    {
      percentOff,
      endDate
    } = t || {},
    [n, i] = (0, React.useState)(false),
    divRef = (0, React.useRef)(null);
  return (0, React.useEffect)(() => {
    let e = new IntersectionObserver(([e]) => {
      i(!e.isIntersecting);
    }, {
      threshold: [1]
    });
    return divRef.current && e.observe(divRef.current), () => e.disconnect();
  }, []), <ReactJsxRuntime.Fragment>
          {[<div ref={divRef} className={"absolute top-0 h-[1px] w-full pointer-events-none opacity-0"} />, <div data-element-id={"landing-sale-banner-button"} onClick={onClick} className={(0, ChatUtilitiesApi.joinClassNames)("sticky top-0 text-white px-4 py-2.5 text-center text-sm font-bold cursor-pointer z-[100] flex items-center justify-center gap-2", t ? "bg-gradient-to-r from-pink-500 to-red-600" : "bg-red-700", n ? "" : "rounded-t-2xl")}>
              {[t ? <span className={"whitespace-nowrap"}>
                    {[<span aria-hidden={"true"}>{"🎉 "}</span>, <SaleCouponButtonApi.f campaign={t} />, " ·", " ", <Translation.O id={"h6P_DK"} values={{
          percentOff
        }} />, <span className={"hidden font-semibold text-white/90 sm:inline"}>
                        {[" ", <span aria-hidden={"true"}>{"·"}</span>, " ", <Translation.O id={"Q-niJN"} values={{
            endDate
          }} />]}
                      </span>]}
                  </span> : <span>
                    {<Translation.O id={"l7IogV"} components={{
          0: <span />,
          1: <span className={"mx-1 text-white px-1 py-0.5 bg-red-600/90 rounded-lg"} />,
          2: <span className={"inline-block"} />
        }} />}
                  </span>, <ArrowRightIcon className={"w-4 h-4"} />]}
            </div>]}
        </ReactJsxRuntime.Fragment>;
};
