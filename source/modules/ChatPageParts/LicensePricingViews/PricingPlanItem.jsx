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
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { MobileOnlyText } from "../../components/common/MobileOnlyText.jsx";
export function PricingPlanItem({
  showBranding,
  n: callback,
  w: value,
  v: items,
  i18n,
  j: value2,
  N: N10,
  onChangeLicenseKey,
  u: value3,
  m: callback2,
}) {
  return (
    <section>
      <Stack
        position="relative"
        className="isolate"
        pb="6"
        layout="column"
        gap="6"
      >
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <Stack
          layout="row"
          align="center"
          justify="center"
          className={joinClassNames(showBranding ? "sm:justify-between" : "")}
        >
          {showBranding ? (
            <Stack hidden className="sm:flex" align="center" gap="2">
              <img
                src="/logo.png"
                alt="TypingMind"
                width="100"
                height="100"
                className="h-7 w-7 rounded-lg"
              />
              <Text scale="lg" weight="bold">
                Typing
                <span className="text-blue-600 dark:text-blue-400">Mind</span>
              </Text>
            </Stack>
          ) : null}
          <Stack
            layout="row"
            align="center"
            gap="2"
            rounded="full"
            textSize="xs"
            px="3"
            py="1.5"
            fitWidth
            className="max-w-full whitespace-nowrap bg-green-500/10 dark:bg-green-500/20"
          >
            <img
              src="/assets/onboarding/four-half-stars-trustpilot.svg"
              alt={callback({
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
                  0: <Text weight="semibold" />,
                }}
              />
            </span>
            <Text layout="row" gap="1">
              <SpriteImage
                src="/assets/landing-page/trustpilot-logo.svg"
                alt={""}
                aria-hidden="true"
                width="800"
                height="761"
                className="block h-3.5 w-3.5 shrink-0"
              />
              <Text weight="semibold" tone="strong">
                Trustpilot
              </Text>
            </Text>
          </Stack>
        </Stack>
        <Stack space="2">
          <Text
            as="h2"
            scale="xl3"
            className="sm:text-4xl"
            weight="semibold"
            layout="center"
          >
            <Trans id="Wc4YZZ" />
          </Text>
          <div className="text-base text-center text-slate-600 dark:text-slate-300">
            <div>
              <Trans id="4KL39D" />
            </div>
            {value ? <PricingSaleHeadlinePanelView campaign={value} /> : null}
          </div>
        </Stack>
        <Stack space="2">
          <ResponsiveGrid
            columns={{
              base: 1,
              sm: 3,
            }}
            gapX={3}
            gapY={{
              base: 3,
              sm: 3,
            }}
            className="sm:grid-rows-[auto_auto_1fr]"
          >
            {items.map((item) => (
              <div
                data-element-id="pricing-plan-item"
                data-element-key={item.id}
                className={joinClassNames(
                  item?.isPopular
                    ? "border-2 border-sky-500 shadow-md rounded-2xl p-[15px]"
                    : "border border-slate-900/10 dark:border-white/15 rounded-2xl p-4",
                  "bg-white dark:bg-[#09090b]",
                  "relative w-full max-w-sm sm:max-w-none mx-auto transition-all grid grid-cols-[minmax(0,45fr)_minmax(0,55fr)] gap-x-2 gap-y-3 sm:grid-cols-[minmax(0,1fr)] sm:grid-rows-subgrid sm:row-span-3 sm:gap-y-2",
                )}
                key={item.name}
              >
                {item?.isPopular && item?.originalPrice ? (
                  <PercentView
                    className="absolute -top-2 -start-1 sm:start-auto sm:-end-1 z-10"
                    percent={discountPercentage(item)}
                  />
                ) : null}
                <Stack
                  layout="column"
                  align="center"
                  justify="center"
                  gap="3"
                  fullWidth
                  className={joinClassNames(
                    "col-start-1 row-start-1 sm:col-auto sm:row-auto",
                  )}
                >
                  <Stack
                    layout="row"
                    align="center"
                    className="sm:justify-center"
                    gap="2"
                  >
                    {item.icon}
                    <p className="text-slate-700 dark:text-slate-300 text-start sm:text-center text-lg sm:text-base font-semibold">
                      <Trans
                        id="J_hVSQ"
                        values={{
                          0: item.name,
                        }}
                      />
                    </p>
                  </Stack>
                  <Stack space="2">
                    {item?.originalPrice ? (
                      <Stack space="1">
                        <Stack
                          layout="wrap"
                          align="center"
                          justify="center"
                          gapX="1.5"
                          gapY="1"
                          className="sm:flex-nowrap"
                          gapXSm="2"
                        >
                          <div
                            className={joinClassNames(
                              formatPrice(item.price).length > 3
                                ? "text-3xl sm:text-4xl"
                                : "text-4xl",
                              "shrink-0 whitespace-nowrap bg-gradient-to-r from-pink-500 to-red-600 bg-clip-text text-center font-extrabold text-transparent dark:from-pink-400 dark:to-red-500",
                            )}
                          >
                            ${formatPrice(item.price)}
                          </div>
                          <Text
                            position="relative"
                            noShrink
                            nowrap
                            scale="xl"
                            weight="medium"
                            className="text-slate-600 dark:text-slate-300"
                          >
                            ${item.originalPrice}
                            <span className="w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200" />
                          </Text>
                        </Stack>
                      </Stack>
                    ) : (
                      <div className="text-center text-4xl font-extrabold">
                        ${item.price}
                      </div>
                    )}
                  </Stack>
                  {item?.subtitle ? (
                    <Text
                      as="p"
                      layout="center"
                      scale="sm"
                      className="text-slate-600 dark:text-slate-300"
                    >
                      {i18n._(item.subtitle)}
                    </Text>
                  ) : null}
                  {item?.originalPrice ? (
                    <PromotionView
                      className="text-center leading-tight tracking-tight text-xs sm:text-sm"
                      promotion={value2}
                    />
                  ) : null}
                </Stack>
                <ThemedButton
                  data-element-id="pricing-plan-buy-button"
                  className="group col-span-2 row-start-2 sm:col-auto sm:row-auto"
                  theme={item?.isPopular ? "blue" : "slate"}
                  onClick={() => N10(item)}
                >
                  <ArrowRightIcon className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200" />
                  <Trans id="jlui7X" />
                  {item.name}
                </ThemedButton>
                <div className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2">
                  <Text
                    as="p"
                    className="sm:block"
                    hidden
                    scale="xs"
                    weight="medium"
                    tone="soft"
                    extraClassName="select-none"
                  >
                    {i18n._(item.featuresHeading)}
                  </Text>
                  <Stack as="ul" space="1">
                    {item.features.map((feature) => (
                      <Stack as="li" cursor="default" key={feature.name.id}>
                        <Stack
                          data-tooltip-id={
                            feature?.tooltip ? PRICING_TOOLTIP_ID : undefined
                          }
                          data-tooltip-content={
                            feature.tooltip
                              ? i18n._(feature.tooltip)
                              : undefined
                          }
                          layout="row"
                          align="center"
                          gap="1"
                          className={joinClassNames(
                            feature?.tooltip
                              ? "underline decoration-dotted decoration-slate-500"
                              : "",
                          )}
                        >
                          <CheckCircleFilledIcon className="text-blue-600 dark:text-blue-400 w-3 h-3 shrink-0" />
                          <Text as="p" scale="sm">
                            {feature.shortName ? (
                              <ReactJsxRuntime.Fragment>
                                <MobileOnlyText>
                                  {i18n._(feature.shortName)}
                                </MobileOnlyText>
                                <Text hidden className="sm:inline">
                                  {i18n._(feature.name)}
                                </Text>
                              </ReactJsxRuntime.Fragment>
                            ) : (
                              i18n._(feature.name)
                            )}
                          </Text>
                        </Stack>
                        {feature?.logos ? (
                          <Stack
                            layout="wrap"
                            align="center"
                            gap="1"
                            className="ps-4"
                            pt="1"
                          >
                            {feature.logos.map((logo, index) => (
                              <span
                                className={joinClassNames(
                                  index >= 5 ? "hidden sm:flex" : "flex",
                                  "overflow-hidden h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-white",
                                )}
                                key={logo.alt}
                              >
                                <NameAltView
                                  name={logo.sprite}
                                  alt={logo.alt}
                                  className="h-full w-full"
                                />
                              </span>
                            ))}
                          </Stack>
                        ) : null}
                      </Stack>
                    ))}
                  </Stack>
                </div>
              </div>
            ))}
          </ResponsiveGrid>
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
        </Stack>
        <LicenseGuarantees />
      </Stack>
      <Stack fullWidth textAlign="center" space="4">
        <Stack layout="wrap" align="center" justify="center" gap="2">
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
            aria-expanded={value3}
            onClick={() => callback2((value4) => !value4)}
          >
            <WidthHeightView3
              className={joinClassNames(
                "w-4 h-4 transition-transform duration-300",
                value3
                  ? "rotate-180"
                  : "group-hover:translate-y-0.5 duration-200",
              )}
            />
            <Trans id="qCo0Wf" />
          </ThemedButton>
        </Stack>
        {value3 ? (
          <PlansRenderBuyButtonView
            plans={items}
            renderBuyButton={(value4) => {
              let theme = value4?.isPopular ? "blue" : "slate";
              return (
                <ThemedButton
                  data-element-id="pricing-comparison-buy-button"
                  data-element-key={value4.id}
                  className="w-full !h-9 !px-2 !text-sm"
                  theme={theme}
                  onClick={() => N10(value4)}
                >
                  <Trans id="jlui7X" />
                  <Text hidden className="sm:inline">
                    {value4.name}
                  </Text>
                </ThemedButton>
              );
            }}
          />
        ) : null}
      </Stack>
    </section>
  );
}
