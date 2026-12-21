import { CheckCircleFilledIcon } from "../../icons/CheckCircleFilledIcon.jsx";
import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  PercentView,
  discountPercentage,
  PRICING_TOOLTIP_ID,
  NameAltView,
  LocalizedLink,
  LicenseGuarantees,
  KeyIcon,
  WidthHeightView3,
} from "../../ChatPage.jsx";
import { formatPrice } from "../../marketing/PromotionPricingRules.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { PricingSaleHeadlinePanelView } from "../PricingSaleHeadlinePanelView.jsx";
import { PromotionView } from "../PromotionView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PlansRenderBuyButtonView } from "../PlansRenderBuyButtonView.jsx";
export function renderPricingPlanItem({
  showBranding,
  n,
  w,
  v,
  i18n,
  j,
  N,
  onChangeLicenseKey,
  u,
  m,
}) {
  return (
    <section>
      <div className="relative isolate pb-6 flex flex-col gap-6">
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <div
          className={joinClassNames(
            "flex items-center justify-center",
            showBranding ? "sm:justify-between" : "",
          )}
        >
          {showBranding ? (
            <div className="hidden sm:flex items-center gap-2">
              <img
                src="/logo.png"
                alt="TypingMind"
                width="100"
                height="100"
                className="h-7 w-7 rounded-lg"
              />
              <span className="text-lg font-bold">
                Typing
                <span className="text-blue-600 dark:text-blue-400">Mind</span>
              </span>
            </div>
          ) : null}
          <div className="flex w-fit max-w-full items-center gap-2 whitespace-nowrap rounded-full bg-green-500/10 dark:bg-green-500/20 px-3 py-1.5 text-xs">
            <img
              src="/assets/onboarding/four-half-stars-trustpilot.svg"
              alt={n({
                id: "QuiHOK",
              })}
              width="512"
              height="96"
              className="h-4 w-auto"
            />
            <span>
              <Trans
                id="a0cKW1"
                components={{
                  0: <span className="font-semibold" />,
                }}
              />
            </span>
            <span className="flex items-center gap-1">
              <SpriteImage
                src="/assets/landing-page/trustpilot-logo.svg"
                alt={""}
                aria-hidden="true"
                width="800"
                height="761"
                className="block h-3.5 w-3.5 shrink-0"
              />
              <span className="font-semibold text-slate-900 dark:text-white">
                Trustpilot
              </span>
            </span>
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-semibold text-center">
            <Trans id="Wc4YZZ" />
          </h2>
          <div className="text-base text-center text-slate-600 dark:text-slate-300">
            <div>
              <Trans id="4KL39D" />
            </div>
            {w ? <PricingSaleHeadlinePanelView campaign={w} /> : null}
          </div>
        </div>
        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 sm:grid-rows-[auto_auto_1fr] gap-x-3 gap-y-3 sm:gap-y-3">
            {v.map((e) => (
              <div
                data-element-id="pricing-plan-item"
                data-element-key={e.id}
                className={joinClassNames(
                  e?.isPopular
                    ? "border-2 border-sky-500 shadow-md rounded-2xl p-[15px]"
                    : "border border-slate-900/10 dark:border-white/15 rounded-2xl p-4",
                  "bg-white dark:bg-[#09090b]",
                  "relative w-full max-w-sm sm:max-w-none mx-auto transition-all grid grid-cols-[minmax(0,45fr)_minmax(0,55fr)] gap-x-2 gap-y-3 sm:grid-cols-[minmax(0,1fr)] sm:grid-rows-subgrid sm:row-span-3 sm:gap-y-2",
                )}
                key={e.name}
              >
                {e?.isPopular && e?.originalPrice ? (
                  <PercentView
                    className="absolute -top-2 -start-1 sm:start-auto sm:-end-1 z-10"
                    percent={discountPercentage(e)}
                  />
                ) : null}
                <div
                  className={joinClassNames(
                    "col-start-1 row-start-1 sm:col-auto sm:row-auto",
                    "w-full flex flex-col items-center justify-center gap-3",
                  )}
                >
                  <div className="flex items-center sm:justify-center gap-2">
                    {e.icon}
                    <p className="text-slate-700 dark:text-slate-300 text-start sm:text-center text-lg sm:text-base font-semibold">
                      <Trans
                        id="J_hVSQ"
                        values={{
                          0: e.name,
                        }}
                      />
                    </p>
                  </div>
                  <div className="space-y-2">
                    {e?.originalPrice ? (
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 sm:flex-nowrap sm:gap-x-2">
                          <div
                            className={joinClassNames(
                              formatPrice(e.price).length > 3
                                ? "text-3xl sm:text-4xl"
                                : "text-4xl",
                              "shrink-0 whitespace-nowrap bg-gradient-to-r from-pink-500 to-red-600 bg-clip-text text-center font-extrabold text-transparent dark:from-pink-400 dark:to-red-500",
                            )}
                          >
                            ${formatPrice(e.price)}
                          </div>
                          <span className="relative shrink-0 whitespace-nowrap text-xl font-medium text-slate-600 dark:text-slate-300">
                            ${e.originalPrice}
                            <span className="w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-4xl font-extrabold">
                        ${e.price}
                      </div>
                    )}
                  </div>
                  {e?.subtitle ? (
                    <p className="text-center text-sm text-slate-600 dark:text-slate-300">
                      {i18n._(e.subtitle)}
                    </p>
                  ) : null}
                  {e?.originalPrice ? (
                    <PromotionView
                      className="text-center leading-tight tracking-tight text-xs sm:text-sm"
                      promotion={j}
                    />
                  ) : null}
                </div>
                <ThemedButton
                  data-element-id="pricing-plan-buy-button"
                  className="group col-span-2 row-start-2 sm:col-auto sm:row-auto"
                  theme={e?.isPopular ? "blue" : "slate"}
                  onClick={() => N(e)}
                >
                  <ArrowRightIcon className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200" />
                  <Trans id="jlui7X" />
                  {e.name}
                </ThemedButton>
                <div className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2">
                  <p className="sm:block hidden text-xs font-medium text-slate-500 dark:text-slate-400 select-none">
                    {i18n._(e.featuresHeading)}
                  </p>
                  <ul className="space-y-1">
                    {e.features.map((e) => (
                      <li className="cursor-default" key={e.name.id}>
                        <div
                          data-tooltip-id={
                            e?.tooltip ? PRICING_TOOLTIP_ID : void 0
                          }
                          data-tooltip-content={
                            e.tooltip ? i18n._(e.tooltip) : void 0
                          }
                          className={joinClassNames(
                            e?.tooltip
                              ? "underline decoration-dotted decoration-slate-500"
                              : "",
                            "flex items-center gap-1",
                          )}
                        >
                          <CheckCircleFilledIcon className="text-blue-600 dark:text-blue-400 w-3 h-3 shrink-0" />
                          <p className="text-sm">
                            {e.shortName ? (
                              <ReactJsxRuntime.Fragment>
                                <span className="sm:hidden">
                                  {i18n._(e.shortName)}
                                </span>
                                <span className="hidden sm:inline">
                                  {i18n._(e.name)}
                                </span>
                              </ReactJsxRuntime.Fragment>
                            ) : (
                              i18n._(e.name)
                            )}
                          </p>
                        </div>
                        {e?.logos ? (
                          <div className="flex flex-wrap items-center gap-1 ps-4 pt-1">
                            {e.logos.map((e, t) => (
                              <span
                                className={joinClassNames(
                                  t >= 5 ? "hidden sm:flex" : "flex",
                                  "overflow-hidden h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-white",
                                )}
                                key={e.alt}
                              >
                                <NameAltView
                                  name={e.sprite}
                                  alt={e.alt}
                                  className="h-full w-full"
                                />
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="mx-auto flex items-center justify-center gap-x-1 flex-wrap text-xs text-slate-500 dark:text-slate-400 text-center max-w-xl mx-auto">
            <Trans id="6INKCX" /> <span>{" · "}</span>
            <div>
              <LocalizedLink
                data-element-id="pricing-privacy-link"
                target="_blank"
                href="/privacy"
                className="hover:underline"
              >
                <Trans id="ScJ9fj" />
              </LocalizedLink>{" "}
              {"·"}{" "}
              <LocalizedLink
                data-element-id="pricing-terms-link"
                target="_blank"
                href="/terms"
                className="hover:underline"
              >
                <Trans id="UCLeG0" />
              </LocalizedLink>
            </div>
          </div>
        </div>
        <LicenseGuarantees />
      </div>
      <div className="w-full text-center space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {onChangeLicenseKey ? (
            <ThemedButton
              data-element-id="pricing-have-license-key-button"
              onClick={() => onChangeLicenseKey()}
              className="!text-sm"
              theme="transparent"
            >
              <KeyIcon className="w-3.5 h-3.5" />
              <Trans id="aysBZ6" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="pricing-compare-plans-button"
            className="!text-sm group"
            theme="transparent"
            aria-expanded={u}
            onClick={() => m((e) => !e)}
          >
            <WidthHeightView3
              className={joinClassNames(
                "w-4 h-4 transition-transform duration-300",
                u ? "rotate-180" : "group-hover:translate-y-0.5 duration-200",
              )}
            />
            <Trans id="qCo0Wf" />
          </ThemedButton>
        </div>
        {u ? (
          <PlansRenderBuyButtonView
            plans={v}
            renderBuyButton={(e) => {
              let t = e?.isPopular ? "blue" : "slate";
              return (
                <ThemedButton
                  data-element-id="pricing-comparison-buy-button"
                  data-element-key={e.id}
                  className="w-full !h-9 !px-2 !text-sm"
                  theme={t}
                  onClick={() => N(e)}
                >
                  <Trans id="jlui7X" />
                  <span className="hidden sm:inline">{e.name}</span>
                </ThemedButton>
              );
            }}
          />
        ) : null}
      </div>
    </section>
  );
}
