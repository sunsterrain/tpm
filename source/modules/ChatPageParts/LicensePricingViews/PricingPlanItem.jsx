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
import { Box } from "../../components/ui/Box.jsx";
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
      <Column position="relative" isolate pb="6" gap="6">
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <div className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]" />
        <CenteredRow justifySm={showBranding ? "between" : undefined}>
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
                <Text tone="link">Mind</Text>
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
            maxWidth="full"
            nowrap
            className="bg-green-500/10 dark:bg-green-500/20"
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
          <Box tone="bodyLight" textSize="base" textAlign="center">
            <div>
              <Trans id="4KL39D" /* Buy once, use forever */ />
            </div>
            {campaign ? <PricingSaleHeadlinePanel campaign={campaign} /> : null}
          </Box>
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
              <Stack
                data-element-id="pricing-plan-item"
                data-element-key={plan.id}
                layout="grid"
                fullWidth
                position="relative"
                rounded="2xl"
                gapX="2"
                gapY="3"
                mx="auto"
                fill="white"
                transition="all"
                maxWidth="sm"
                className={joinClassNames(
                  "dark:bg-[#09090b] sm:max-w-none grid-cols-[minmax(0,45fr)_minmax(0,55fr)] sm:grid-cols-[minmax(0,1fr)] sm:grid-rows-subgrid sm:row-span-3 sm:gap-y-2",
                  plan?.isPopular
                    ? "border-2 border-sky-500 shadow-md p-[15px]"
                    : "border border-slate-900/10 dark:border-white/15 p-4",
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
                  <Row justifySm="center" gap="2">
                    {plan.icon}
                    <Paragraph
                      tone="label"
                      scale="lg"
                      weight="semibold"
                      layout="start"
                      className="sm:text-center sm:text-base"
                    >
                      <Trans
                        id="J_hVSQ"
                        /* {0} */ values={{
                          0: plan.name,
                        }}
                      />
                    </Paragraph>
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
                            tone="bodyLight"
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
                    <Paragraph layout="center" scale="sm" tone="bodyLight">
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
                  group
                  className="col-span-2 row-start-2 sm:col-auto sm:row-auto"
                  theme={plan?.isPopular ? "blue" : "slate"}
                  onClick={() => handleRememberPageLocale(plan)}
                >
                  <ArrowRightIcon className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200" />
                  <Trans id="jlui7X" /* Buy */ />
                  {plan.name}
                </ThemedButton>
                <div className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2">
                  <Paragraph
                    from="small"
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
                                <Text hidden from="smallInline">
                                  {i18n._(feature.name)}
                                </Text>
                              </>
                            ) : (
                              i18n._(feature.name)
                            )}
                          </Paragraph>
                        </Row>
                        {feature?.logos ? (
                          <WrappingRow align="center" gap="1" ps="4" pt="1">
                            {feature.logos.map((logo, index) => (
                              <Text
                                noShrink
                                rounded="full"
                                fill="white"
                                overflowHidden
                                justify="center"
                                alignItems="center"
                                className={joinClassNames(
                                  "h-3.5 w-3.5",
                                  index >= 5 ? "hidden sm:flex" : "flex",
                                )}
                                key={logo.alt}
                              >
                                <BrandLogo
                                  name={logo.sprite}
                                  alt={logo.alt}
                                  className="h-full w-full"
                                />
                              </Text>
                            ))}
                          </WrappingRow>
                        ) : null}
                      </Stack>
                    ))}
                  </Stack>
                </div>
              </Stack>
            ))}
          </ResponsiveGrid>
          <Stack
            layout="wrap"
            tone="soft"
            align="center"
            justify="center"
            textSize="xs"
            textAlign="center"
            gapX="1"
            mx="auto"
            maxWidth="xl"
          >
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
          </Stack>
        </Stack>
        <LicenseGuarantees />
      </Column>
      <Stack fullWidth textAlign="center" space="4">
        <WrappingRow align="center" justify="center" gap="2">
          {onChangeLicenseKey ? (
            <ThemedButton
              data-element-id="pricing-have-license-key-button"
              onClick={() => onChangeLicenseKey()}
              text="sm"
              theme="transparent"
            >
              <KeyIcon className="w-3.5 h-3.5" />
              <Trans id="aysBZ6" /* I already have a License Key */ />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="pricing-compare-plans-button"
            text="sm"
            group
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
                  fullWidth
                  text="sm"
                  height="9"
                  px="2"
                  theme={theme}
                  onClick={() => handleRememberPageLocale(plan)}
                >
                  <Trans id="jlui7X" /* Buy */ />
                  <Text hidden from="smallInline">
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
