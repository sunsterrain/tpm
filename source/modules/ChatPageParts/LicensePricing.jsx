import { UserGroupIcon } from "../icons/UserGroupIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { renderPricingPlanItem } from "./LicensePricingViews/PricingPlanItem.jsx";
import { Translation, SiteLocaleHookApi, useLicenseKey2, PromotionPricingRulesApi, licensePlans, ActivePromotionHookApi, initializePaddle, RuntimeEnvironmentSection1, SharedEnvironmentApi, Locale, tA, SentryBrowser, LocalizationSection1, AccountSection1, tf, tb, tg, tj, RuntimeEnvironmentApi, es, tM, ChatUtilitiesApi, ThemedButtonApi, ArrowRightIconApi, SiteLocaleHookSection1, PercentView, discountPercentage, tN, CheckCircleFilledIconApi, NameAltView, ChatPageView2, ChatPageView8, WidthHeightView5, WidthHeightView4, customerReviews, licensePrice, UserGroupIconApi, pricingSections, ChatPageView4 } from "../ChatPage.jsx";
import * as React from "react";
import { UpgradeLicenseButtonView } from "./UpgradeLicenseButtonView.jsx";
import { PricingSaleHeadlinePanelView } from "./PricingSaleHeadlinePanelView.jsx";
import { PromotionView } from "./PromotionView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PlansRenderBuyButtonView } from "./PlansRenderBuyButtonView.jsx";
import { ChatPageView3 } from "./ChatPageView3.jsx";
import { TestimonialShowSourceView } from "./TestimonialShowSourceView.jsx";
import { ChatPageView6 } from "./ChatPageView6.jsx";
import { WidthHeightView6 } from "./WidthHeightView6.jsx";
import { ShowTitleView } from "./ShowTitleView.jsx";
export function LicensePricing({
  onChangeLicenseKey,
  licensePayload,
  showBranding = true
}) {
  let {
      i18n,
      _: n
    } = (0, Translation.z)(),
    {
      localizeHref,
      rememberPageLocale
    } = (0, SiteLocaleHookApi.f)(),
    [licenseKey2, setLicenseKey2] = useLicenseKey2(""),
    [d, c] = (0, React.useState)(false),
    [u, m] = (0, React.useState)(false),
    [x, p] = (0, React.useState)(false),
    b = (0, React.useRef)(null),
    j = (0, PromotionPricingRulesApi.Z)(),
    v = licensePlans.map(e => "premium" === e.id ? {
      ...e,
      ...j.premium
    } : e),
    w = (0, ActivePromotionHookApi.f)(),
    y = async () => {
      try {
        b.current = await initializePaddle({
          environment: (0, RuntimeEnvironmentSection1.V)(),
          token: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
          eventCallback: function (e) {
            if ("checkout.completed" === e.name) {
              let t = e.data?.transaction_id;
              window.location.href = "/?paddle_transaction_id=" + t;
            }
          }
        });
      } catch (error) {
        window.alert(Locale.f._(tA)), console.error("Failed to load Paddle", error), SentryBrowser.y(error);
      }
    },
    k = (0, React.useEffectEvent)(() => y());
  (0, React.useEffect)(() => {
    k(), (0, LocalizationSection1.p)(), (0, AccountSection1.f)("show-pricing-page", {
      [tf]: tb(tf),
      [tg]: tj(tg)
    });
  }, []);
  let N = e => {
      let t, s;
      if (!(0, RuntimeEnvironmentApi.m)(window.location.origin)) {
        window.location.href = `${(0, RuntimeEnvironmentApi.V)()}/buy`;
        return;
      }
      let n = (t = document.cookie.match(/(?:^|;\s*)tm_referral=([^;]+)/)) ? decodeURIComponent(t[1]) : null,
        i = (() => {
          try {
            return window.localStorage.getItem("tmReferralCode") || null;
          } catch {
            return null;
          }
        })(),
        l = n || i || null,
        o = tb(tf),
        d = tb(tg),
        c = {
          ...(l ? {
            tmReferralCode: l
          } : {}),
          ...(0, LocalizationSection1.K)(),
          ...(o ? {
            [tf]: o
          } : {}),
          ...(d ? {
            [tg]: d
          } : {})
        };
      rememberPageLocale(), b.current?.Checkout.open({
        ...((s = es[i18n.locale]) ? {
          settings: {
            locale: s
          }
        } : {}),
        discountCode: e.paddleDiscountCode,
        items: [{
          priceId: e.paddlePriceID,
          quantity: 1
        }],
        ...(Object.keys(c).length > 0 ? {
          customData: c
        } : {})
      });
    },
    C = tM.includes(licensePayload?.payload?.plan);
  return <div className={"text-slate-900 dark:text-white antialiased"}>
      {[licenseKey2 && onChangeLicenseKey && !d ? <section className={"text-center space-y-2 border-b border-slate-900/10 pb-12 pt-8 border-dashed dark:border-white/10"}>
            {[<div className={"space-y-2 text-sm text-center"}>
                {[<h2 className={"text-3xl sm:text-4xl font-semibold"}>
                    {C ? <Translation.O id={"XZFk-E"} /> : <Translation.O id={"ivQI97"} />}
                  </h2>, <div className={"text-slate-600 dark:text-slate-300 space-x-1"}>
                    {[<Translation.O id={"WQv9_K"} values={{
            0: licenseKey2.slice(-4)
          }} components={{
            0: <code />
          }} />, <button data-element-id={"pricing-change-license-key-button"} onClick={onChangeLicenseKey} className={"text-blue-600 hover:underline dark:text-blue-400 font-semibold transition-all inline-block"}>
                        {["(", <Translation.O id={"o-XJ9D"} />, ")"]}
                      </button>]}
                  </div>]}
              </div>, licensePayload ? <div className={"space-y-4"}>
                  {[<div>
                      {<Translation.O id={"2LLYJB"} values={{
            0: (0, ChatUtilitiesApi.O7)(licensePayload?.payload?.plan || "?")
          }} components={{
            0: <b className={"text-green-600 dark:text-green-400"} />
          }} />}
                    </div>, C ? <UpgradeLicenseButtonView licensePayload={licensePayload} /> : null]}
                </div> : null, <ThemedButton data-element-id={"buy-another-license-button"} theme={C ? "slate" : "blue"} onClick={() => {
        c(true), setTimeout(() => {
          y();
        }, 500);
      }} className={"!text-sm"}>
                {[<Translation.O id={"FfwaxB"} />, <ArrowRightIcon className={"w-4 h-4"} />]}
              </ThemedButton>]}
          </section> : renderPricingPlanItem({
      showBranding,
      n,
      w,
      v,
      i18n,
      j,
      N,
      onChangeLicenseKey,
      u,
      m
    }), <section className={"mt-12 relative -mx-4 sm:-mx-6 overflow-hidden"}>
          {[<div className={"absolute inset-0 bg-[url('/assets/landing-page/hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:hidden"} aria-hidden={"true"} />, <div className={"absolute inset-0 bg-[url('/assets/marketing/dark-hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:block hidden"} aria-hidden={"true"} />, <div className={"relative px-6 flex flex-col gap-8"}>
              {[<h2 className={"text-2xl sm:text-3xl font-semibold text-center"}>
                  {[<Translation.O id={"fq0Gc0"} />, <span className={"inline-block"}>
                      {<Translation.O id={"jkbHit"} />}
                    </span>]}
                </h2>, <ChatPageView3 />, <div className={"mx-auto w-full min-w-0 flow-root"}>
                  {[<div className={(0, ChatUtilitiesApi.joinClassNames)(!x && customerReviews.length > 8 ? "max-h-[80rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]" : "", "relative z-10")}>
                      {<div className={"columns-1 sm:columns-2 gap-4"}>
                          {(x ? customerReviews : customerReviews.slice(0, 10)).map((e, t) => <TestimonialShowSourceView testimonial={e} key={t} />)}
                        </div>}
                    </div>, customerReviews.length > 8 ? <div className={"mt-4 relative z-10 flex justify-center"}>
                        {<ThemedButton data-element-id={"pricing-testimonials-toggle-button"} theme={"transparent"} className={"!text-sm"} aria-expanded={x} onClick={() => p(e => !e)}>
                            {[x ? <Translation.O id={"6lGV3K"} /> : <Translation.O id={"EBL9TK"} />, <WidthHeightView4 className={(0, ChatUtilitiesApi.joinClassNames)(x ? "rotate-180" : "", "w-4 h-4 transition-transform")} />]}
                          </ThemedButton>}
                      </div> : null]}
                </div>]}
            </div>]}
        </section>, <section>{<ChatPageView6 />}</section>, <section className={"mt-24 space-y-8"}>
          {[<h2 className={"sm:text-center text-start text-3xl sm:text-4xl font-semibold"}>
              {<Translation.O id={"ZR-NTl"} />}
            </h2>, <div className={"flex flex-col gap-4"}>
              {[<div className={"p-4 border border-slate-900/10 dark:border-white/10 rounded-2xl grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-4"}>
                  {[<div className={"contents sm:block sm:space-y-2"}>
                      {[<div className={"flex flex-col gap-2"}>
                          {[<WidthHeightView6 className={"w-5 h-5 text-green-600 dark:text-green-400"} />, <h3 className={"text-lg sm:text-xl font-semibold whitespace-nowrap sm:whitespace-normal"}>
                              {<Translation.O id={"HttmMg"} />}
                            </h3>]}
                        </div>, <div className={"col-span-2 row-start-2 sm:col-auto sm:row-auto text-sm text-slate-600 dark:text-slate-300"}>
                          {<Translation.O id={"9IfllE"} components={{
                0: <b className={"text-slate-900 dark:text-white"} />,
                1: <b className={"text-slate-900 dark:text-white"} />,
                2: <b className={"text-slate-900 dark:text-white"} />
              }} />}
                        </div>]}
                    </div>, <div className={"contents sm:flex sm:w-full sm:flex-col sm:gap-2 sm:max-w-[200px] sm:items-end"}>
                      {[<div className={"col-start-2 row-start-1 sm:col-auto sm:row-auto flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1"}>
                          {[<span className={"shrink-0 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 px-1.5 py-0.5 text-[11px] sm:text-xs font-semibold text-white border border-pink-400 whitespace-nowrap"}>
                              {["-", discountPercentage(licensePrice), "% ", <Translation.O id={"Bdtwnw"} />]}
                            </span>, <span className={"text-3xl font-bold"}>
                              {["$", licensePrice.price]}
                            </span>, <span className={"relative text-base font-medium text-slate-600 dark:text-slate-300"}>
                              {["$", licensePrice.originalPrice, <span className={"w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200"} />]}
                            </span>]}
                        </div>, <ThemedButton data-element-id={"pricing-bulk-license-buy-button"} theme={"blue"} className={"col-span-2 row-start-3 w-full sm:col-auto sm:row-auto sm:w-fit"} onClick={() => {
              N({
                name: "Bulk License",
                id: "bulk_license",
                paddlePriceID: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_PADDLE_BULK_PRICE_ID
              });
            }}>
                          {<Translation.O id={"HK09MK"} />}
                        </ThemedButton>, <PromotionView className={"sm:mx-0 mx-auto col-span-2 row-start-4 sm:col-auto sm:row-auto text-xs"} />]}
                    </div>]}
                </div>, <div className={"p-4 border border-slate-900/10 dark:border-white/10 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"}>
                  {[<div className={"space-y-2"}>
                      {[<UserGroupIcon className={"w-5 h-5 text-blue-600 dark:text-blue-400"} />, <h3 className={"text-lg sm:text-xl font-semibold"}>
                          {["TypingMind ", <Translation.O id={"Ank_43"} />]}
                        </h3>, <div className={"text-sm text-slate-600 dark:text-slate-300"}>
                          {<Translation.O id={"Ix4ZTb"} components={{
                0: <b className={"text-slate-900 dark:text-white"} />,
                1: <b className={"text-slate-900 dark:text-white"} />
              }} />}
                        </div>]}
                    </div>, <div className={"flex w-full flex-col gap-2 items-start w-full sm:max-w-[155px] sm:items-end"}>
                      {<ThemedButton data-element-id={"pricing-custom-link"} as={"a"} theme={"slate"} className={"w-full"} href={localizeHref("https://custom.typingmind.com")} target={"_blank"}>
                          {<Translation.O id={"DMAOgZ"} />}
                        </ThemedButton>}
                    </div>]}
                </div>]}
            </div>]}
        </section>, <section className={"mt-24 text-white p-4 sm:p-10 flex flex-col gap-4 text-center rounded-3xl bg-[url('/assets/landing-page/cta-bg.webp')] bg-cover bg-top"}>
          {[<h3 className={"text-center text-xl sm:text-2xl font-semibold"}>
              {<Translation.O id={"h902gP"} />}
            </h3>, <p className={"text-sm font-medium"}>
              {<Translation.O id={"3-bTLm"} components={{
          0: <b />
        }} />}
            </p>, <ThemedButton data-element-id={"pricing-changelog-link"} theme={"white"} className={"!text-sm w-fit mx-auto"} target={"_blank"} as={"a"} href={localizeHref("https://www.typingmind.com/changelog")}>
              {<Translation.O id={"wSbUOV"} />}
            </ThemedButton>]}
        </section>, <section className={"mt-24 sm:p-2 flex flex-col gap-8"}>
          {[<h2 className={"text-3xl sm:text-4xl font-semibold text-center"}>
              {<Translation.O id={"I8g_BK"} />}
            </h2>, <div className={"w-full columns-1 gap-x-10 sm:columns-2"}>
              {pricingSections.map(e => <div className={"mb-6 break-inside-avoid cursor-default text-start"} key={e.title.id}>
                  {[<h3 className={"pb-1 text-xs font-semibold text-slate-500 dark:text-slate-400"}>
                      {i18n._(e.title)}
                    </h3>, <ul>
                      {e.items.map(e => <li className={"flex items-center justify-between py-1.5"} key={e.label.id}>
                          {[<span className={"text-sm"}>{i18n._(e.label)}</span>, e.icons ? <span className={"flex shrink-0 items-center gap-1"}>
                                {e.icons.map((_Viewe3, t) => <_Viewe3 aria-hidden={"true"} className={"h-4 w-4 shrink-0"} width={"100%"} height={"100%"} key={t} />)}
                              </span> : e.logos ? <span className={"flex shrink-0 items-center gap-1"}>
                                {e.logos.map(e => e.icon ? <e.icon aria-hidden={"true"} className={"h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300"} width={"100%"} height={"100%"} key={e.alt} /> : e.flag ? <span title={i18n._(e.alt)} key={e.flag}>
                                      {e.flag}
                                    </span> : e.text ? <span className={(0, ChatUtilitiesApi.joinClassNames)(e.color, "rounded px-1.5 py-[0.5px] text-[8px] font-semibold uppercase")} key={e.text}>
                                      {e.text}
                                    </span> : <NameAltView name={e.sprite} alt={e.alt} className={"block h-4 w-4 shrink-0 overflow-hidden rounded-full bg-white"} key={e.alt} />)}
                              </span> : <e.icon aria-hidden={"true"} className={"h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"} width={"100%"} height={"100%"} />]}
                        </li>)}
                    </ul>]}
                </div>)}
            </div>, <div className={"flex justify-center -mt-6"}>
              {<a data-element-id={"pricing-feature-list-link"} href={"https://docs.typingmind.com/feature-list"} target={"_blank"} className={"flex items-center justify-center gap-1 w-fit font-medium text-blue-600 dark:text-blue-400 mx-auto hover:underline text-center transition-all"}>
                  {[<Translation.O id={"EVqBJV"} />, <ArrowRightIcon className={"h-4 w-4 shrink-0"} />]}
                </a>}
            </div>]}
        </section>, <div className={"mt-24"}>{<ShowTitleView showTitle={true} />}</div>, <ChatPageView4 />]}
    </div>;
}
