import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { SiteLocationContextApi as SiteLocationContextApiImport } from "../state/SiteLocationContext.jsx";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { SaleCouponButtonApi as SaleCouponButtonApiImport } from "./SaleCouponButton.jsx";
import { SaleCouponButtonSection1 as SaleCouponButtonSection1Import } from "./SaleCouponButton.jsx";
import { ActivePromotionHookApi as ActivePromotionHookApiImport } from "./ActivePromotionHook.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ArrowRightIconApi as ArrowRightIconApiImport } from "../icons/ArrowRightIcon.jsx";
import { CloseIconApi as CloseIconApiImport } from "../icons/CloseIcon.jsx";
import { MarketingRouteCatalogApi as MarketingRouteCatalogApiImport } from "../i18n/MarketingRouteCatalog.jsx";
let SaleBannerApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  SiteLocationContextApi = SiteLocationContextApiImport,
  LinguiReact = LinguiReactImport,
  SaleCouponButtonApi = SaleCouponButtonApiImport,
  SaleCouponButtonSection1 = SaleCouponButtonSection1Import,
  ActivePromotionHookApi = ActivePromotionHookApiImport,
  React = ReactImport,
  ArrowRightIconApi = ArrowRightIconApiImport,
  CloseIconApi = CloseIconApiImport,
  MarketingRouteCatalogApi = MarketingRouteCatalogApiImport;
let c = "--sale-banner-height";
SaleBannerApi = {
  default: function () {
    let {
        _: e
      } = (0, LinguiReact.z)(),
      f = (0, ActivePromotionHookApi.f)(),
      h = (0, SiteLocationContextApi.D)(),
      m = f ? (0, MarketingRouteCatalogApi.A)(f.promotionId) : null,
      [p, x] = (0, React.useState)(null);
    (0, React.useLayoutEffect)(() => {
      m && x({
        key: m,
        dismissed: (e => {
          try {
            return "1" === window.localStorage.getItem(e);
          } catch (error) {
            return false;
          }
        })(m)
      });
    }, [m]);
    let g = !!m && p?.key === m && !p.dismissed;
    if ((0, React.useLayoutEffect)(() => {
      if (!g) return;
      let style = document.documentElement.style;
      return style.setProperty(c, "2.25rem"), () => style.removeProperty(c);
    }, [g]), !g) return null;
    let {
      percentOff,
      code,
      endDate,
      endDateShort
    } = f;
    return <div role={"region"} aria-label={e({
      id: "yHdbuH"
    })} data-element-id={"marketing-sale-banner-panel"} className={"sticky top-0 z-[60] flex h-9 items-center bg-gradient-to-r from-pink-500 to-red-600 text-white"}>
        {[<div className={"flex min-w-0 flex-1 items-center [justify-content:safe_center] overflow-hidden gap-x-2 whitespace-nowrap ps-3 text-xs sm:gap-x-2.5 sm:ps-10 sm:text-sm"}>
            {[<a href={h(MarketingRouteCatalogApi.d)} dir={"auto"} data-element-id={"marketing-sale-banner-offer-link"} className={"font-bold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"}>
                {[<span aria-hidden={"true"}>{"🎉 "}</span>, <span className={"hidden sm:inline"}>
                    {[<SaleCouponButtonApi.f campaign={f} />, " ·", " "]}
                  </span>, <LinguiReact.O id={"h6P_DK"} values={{
            percentOff
          }} />]}
              </a>, <span aria-hidden={"true"}>{"·"}</span>, <span className={"inline-flex items-center gap-1.5"}>
                {[<span className={"hidden lg:inline"}>
                    {<LinguiReact.O id={"G5u0JQ"} />}
                  </span>, <SaleCouponButtonSection1.f code={code} />]}
              </span>, <span className={"hidden text-white/90 md:inline"}>
                {[<span aria-hidden={"true"}>{"· "}</span>, <span className={"hidden lg:inline"}>
                    {<LinguiReact.O id={"Q-niJN"} values={{
              endDate
            }} />}
                  </span>, <span className={"lg:hidden"}>
                    {<LinguiReact.O id={"Z2PtAw"} values={{
              endDateShort
            }} />}
                  </span>]}
              </span>, <a href={h(MarketingRouteCatalogApi.d)} data-element-id={"marketing-sale-banner-cta-link"} className={"hidden items-center gap-1 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"}>
                {[<LinguiReact.O id={"ADdmVT"} />, <ArrowRightIcon className={"h-3 w-3"} />]}
              </a>]}
          </div>, <button type={"button"} onClick={() => {
        try {
          window.localStorage.setItem(m, "1");
        } catch (error) {
          console.error(error);
        }
        x({
          key: m,
          dismissed: true
        });
      }} aria-label={e({
        id: "1QfxQT"
      })} data-element-id={"marketing-sale-banner-dismiss-button"} className={"me-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/90 hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:me-2"}>
            {<CloseIcon className={"h-4 w-4"} />}
          </button>]}
      </div>;
  }
};
export { SaleBannerApi };
