import { CheckCircleFilledIcon } from "../../icons/CheckCircleFilledIcon.jsx";
import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  DiscountRibbon,
  discountPercentage,
  PRICING_TOOLTIP_ID,
  BrandLogo,
  LocalizedLink,
  LicenseGuarantees,
  KeyIcon,
  ArrowDownIcon,
} from "../../ChatPage.jsx";
import { formatPrice } from "../../marketing/PromotionPricingRules.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { PricingSaleHeadlinePanel } from "../PricingSaleHeadlinePanel.jsx";
import { PromotionCountdown } from "../PromotionCountdown.jsx";
import { PlansRenderBuyButton } from "../PlansRenderBuyButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { MobileOnlyText } from "../../components/common/MobileOnlyText.jsx";
export function PricingPlanItem({
  showBranding,
  callback: translate,
  promotion: campaign,
  mapped: plans,
  i18n,
  activePromotion: promotion,
  handleRememberPageLocale,
  onChangeLicenseKey,
  value3: isExpanded,
  m: setIsExpanded,
}) {
  return (
    <section>
      <Column position="relative" className="isolate" pb="6" gap="6">
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <CenteredRow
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
          <Row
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
              alt={translate({
                id: "QuiHOK" /* 4.6 stars */,
              })}
              width="512"
              height="96"
              className="h-4 w-auto"
            />
            <span>
              <Trans
                id="a0cKW1"
                /* <0>4.6 · 628</0> reviews */ components={{
                  0: <Text weight="semibold" />,
                }}
              />
            </span>
            <InlineRow gap="1">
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
            </InlineRow>
          </Row>
        </CenteredRow>
        <Stack space="2">
          <DialogHeading scale="xl3" className="sm:text-4xl">
            <Trans id="Wc4YZZ" /* Get a lifetime license */ />
          </DialogHeading>
          <div className="text-base text-center text-slate-600 dark:text-slate-300">
            <div>
              <Trans id="4KL39D" /* Buy once, use forever */ />
            </div>
            {campaign ? <PricingSaleHeadlinePanel campaign={campaign} /> : null}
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
            {plans.map((plan) => (
              <div
                data-element-id="pricing-plan-item"
                data-element-key={plan.id}
                className={joinClassNames(
                  plan?.isPopular
                    ? "border-2 border-sky-500 shadow-md rounded-2xl p-[15px]"
                    : "border border-slate-900/10 dark:border-white/15 rounded-2xl p-4",
                  "bg-white dark:bg-[#09090b]",
                  "relative w-full max-w-sm sm:max-w-none mx-auto transition-all grid grid-cols-[minmax(0,45fr)_minmax(0,55fr)] gap-x-2 gap-y-3 sm:grid-cols-[minmax(0,1fr)] sm:grid-rows-subgrid sm:row-span-3 sm:gap-y-2",
                )}
                key={plan.name}
              >
                {plan?.isPopular && plan?.originalPrice ? (
                  <DiscountRibbon
                    className="absolute -top-2 -start-1 sm:start-auto sm:-end-1 z-10"
                    percent={discountPercentage(plan)}
                  />
                ) : null}
                <Column
                  align="center"
                  justify="center"
                  gap="3"
                  fullWidth
                  className={joinClassNames(
                    "col-start-1 row-start-1 sm:col-auto sm:row-auto",
                  )}
                >
                  <Row className="sm:justify-center" gap="2">
                    {plan.icon}
                    <p className="text-slate-700 dark:text-slate-300 text-start sm:text-center text-lg sm:text-base font-semibold">
                      <Trans
                        id="J_hVSQ"
                        /* {0} */ values={{
                          0: plan.name,
                        }}
                      />
                    </p>
                  </Row>
                  <Stack space="2">
                    {plan?.originalPrice ? (
                      <Stack space="1">
                        <WrappingRow
                          align="center"
                          justify="center"
                          gapX="1.5"
                          gapY="1"
                          className="sm:flex-nowrap"
                          gapXSm="2"
                        >
                          <div
                            className={joinClassNames(
                              formatPrice(plan.price).length > 3
                                ? "text-3xl sm:text-4xl"
                                : "text-4xl",
                              "shrink-0 whitespace-nowrap bg-gradient-to-r from-pink-500 to-red-600 bg-clip-text text-center font-extrabold text-transparent dark:from-pink-400 dark:to-red-500",
                            )}
                          >
                            ${formatPrice(plan.price)}
                          </div>
                          <Text
                            position="relative"
                            noShrink
                            nowrap
                            scale="xl"
                            weight="medium"
                            className="text-slate-600 dark:text-slate-300"
                          >
                            ${plan.originalPrice}
                            <span className="w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200" />
                          </Text>
                        </WrappingRow>
                      </Stack>
                    ) : (
                      <div className="text-center text-4xl font-extrabold">
                        ${plan.price}
                      </div>
                    )}
                  </Stack>
                  {plan?.subtitle ? (
                    <Paragraph
                      layout="center"
                      scale="sm"
                      className="text-slate-600 dark:text-slate-300"
                    >
                      {i18n._(plan.subtitle)}
                    </Paragraph>
                  ) : null}
                  {plan?.originalPrice ? (
                    <PromotionCountdown
                      className="text-center leading-tight tracking-tight text-xs sm:text-sm"
                      promotion={promotion}
                    />
                  ) : null}
                </Column>
                <ThemedButton
                  data-element-id="pricing-plan-buy-button"
                  className="group col-span-2 row-start-2 sm:col-auto sm:row-auto"
                  theme={plan?.isPopular ? "blue" : "slate"}
                  onClick={() => handleRememberPageLocale(plan)}
                >
                  <ArrowRightIcon className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200" />
                  <Trans id="jlui7X" /* Buy */ />
                  {plan.name}
                </ThemedButton>
                <div className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2">
                  <Paragraph
                    className="sm:block"
                    hidden
                    scale="xs"
                    weight="medium"
                    tone="soft"
                    extraClassName="select-none"
                  >
                    {i18n._(plan.featuresHeading)}
                  </Paragraph>
                  <Stack as="ul" space="1">
                    {plan.features.map((feature) => (
                      <Stack as="li" cursor="default" key={feature.name.id}>
                        <Row
                          data-tooltip-id={
                            feature?.tooltip ? PRICING_TOOLTIP_ID : undefined
                          }
                          data-tooltip-content={
                            feature.tooltip
                              ? i18n._(feature.tooltip)
                              : undefined
                          }
                          gap="1"
                          className={joinClassNames(
                            feature?.tooltip
                              ? "underline decoration-dotted decoration-slate-500"
                              : "",
                          )}
                        >
                          <CheckCircleFilledIcon className="text-blue-600 dark:text-blue-400 w-3 h-3 shrink-0" />
                          <Paragraph scale="sm">
                            {feature.shortName ? (
                              <>
                                <MobileOnlyText>
                                  {i18n._(feature.shortName)}
                                </MobileOnlyText>
                                <Text hidden className="sm:inline">
                                  {i18n._(feature.name)}
                                </Text>
                              </>
                            ) : (
                              i18n._(feature.name)
                            )}
                          </Paragraph>
                        </Row>
                        {feature?.logos ? (
                          <WrappingRow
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
                                <BrandLogo
                                  name={logo.sprite}
                                  alt={logo.alt}
                                  className="h-full w-full"
                                />
                              </span>
                            ))}
                          </WrappingRow>
                        ) : null}
                      </Stack>
                    ))}
                  </Stack>
                </div>
              </div>
            ))}
          </ResponsiveGrid>
          <div className="mx-auto flex items-center justify-center gap-x-1 flex-wrap text-xs text-slate-500 dark:text-slate-400 text-center max-w-xl mx-auto">
            <Trans
              id="6INKCX" /* * Price does not include API costs and additional cloud storage */
            />{" "}
            <span>{" · "}</span>
            <div>
              <LocalizedLink
                data-element-id="pricing-privacy-link"
                target="_blank"
                href="/privacy"
                className="hover:underline"
              >
                <Trans id="ScJ9fj" /* Privacy policy */ />
              </LocalizedLink>{" "}
              {"·"}{" "}
              <LocalizedLink
                data-element-id="pricing-terms-link"
                target="_blank"
                href="/terms"
                className="hover:underline"
              >
                <Trans id="UCLeG0" /* Terms of service */ />
              </LocalizedLink>
            </div>
          </div>
        </Stack>
        <LicenseGuarantees />
      </Column>
      <Stack fullWidth textAlign="center" space="4">
        <WrappingRow align="center" justify="center" gap="2">
          {onChangeLicenseKey ? (
            <ThemedButton
              data-element-id="pricing-have-license-key-button"
              onClick={() => onChangeLicenseKey()}
              className="!text-sm"
              theme="transparent"
            >
              <KeyIcon className="w-3.5 h-3.5" />
              <Trans id="aysBZ6" /* I already have a License Key */ />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="pricing-compare-plans-button"
            className="!text-sm group"
            theme="transparent"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((wasExpanded) => !wasExpanded)}
          >
            <ArrowDownIcon
              className={joinClassNames(
                "w-4 h-4 transition-transform duration-300",
                isExpanded
                  ? "rotate-180"
                  : "group-hover:translate-y-0.5 duration-200",
              )}
            />
            <Trans id="qCo0Wf" /* Compare all plan features */ />
          </ThemedButton>
        </WrappingRow>
        {isExpanded ? (
          <PlansRenderBuyButton
            plans={plans}
            renderBuyButton={(plan) => {
              const theme = plan?.isPopular ? "blue" : "slate";
              return (
                <ThemedButton
                  data-element-id="pricing-comparison-buy-button"
                  data-element-key={plan.id}
                  className="w-full !h-9 !px-2 !text-sm"
                  theme={theme}
                  onClick={() => handleRememberPageLocale(plan)}
                >
                  <Trans id="jlui7X" /* Buy */ />
                  <Text hidden className="sm:inline">
                    {plan.name}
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
