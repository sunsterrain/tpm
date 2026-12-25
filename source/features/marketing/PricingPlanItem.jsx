import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { discountPercentage } from "./discountPercentage.js";
import { PRICING_TOOLTIP_ID } from "./PricingTooltip.jsx";
import { BrandLogo } from "../../shared/ui/BrandLogo.jsx";
import { LicenseGuarantees } from "./LicenseGuarantees.jsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.jsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.jsx";
import { LocalizedLink } from "./LocalizedLink.jsx";
import { formatPrice } from "./PromotionPricingRules.js";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { PricingSaleHeadlinePanel } from "./PricingSaleHeadlinePanel.jsx";
import { PlansRenderBuyButton } from "./PlansRenderBuyButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { PriceStrikeLine } from "../../shared/ui/text/PriceStrikeLine.jsx";
import {
  OriginalPriceText,
  PlanArrowIcon,
  PlanBottomLine,
  PlanCardColumn,
  PlanCountdown,
  PlanDiscountRibbon,
  PlanFeatureIcon,
  PlanFeaturesHeading,
  PlanFootnotes,
  PlanLogoFrame,
  PlanLogoRow,
  PlanPriceNote,
  PlanPriceRow,
  PlanSubtitle,
  PlanSummaryColumn,
  PlanTopGlow,
  PlanTopLine,
  PlanWordmark,
  PricingPlanItemFrame,
  ReviewsRow,
} from "./PricingPlanItemElements.jsx";

export function PricingPlanItem({
  showBranding,
  translate,
  promotion: campaign,
  mapped: plans,
  i18n,
  activePromotion: promotion,
  handleRememberPageLocale,
  onChangeLicenseKey,
  isExpanded,
  m: setIsExpanded,
}) {
  return (
    <section>
      <PlanCardColumn>
        <PlanTopGlow />
        <PlanTopLine />
        <PlanBottomLine />
        <CenteredRow justifySm={showBranding ? "between" : undefined}>
          {showBranding ? (
            <PlanWordmark>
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
            </PlanWordmark>
          ) : null}
          <ReviewsRow>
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
          </ReviewsRow>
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
              <PricingPlanItemFrame
                data-element-id="pricing-plan-item"
                data-element-key={plan.id}
                className={joinClassNames(
                  "dark:bg-[#09090b] sm:max-w-none grid-cols-[minmax(0,45fr)_minmax(0,55fr)] sm:grid-cols-[minmax(0,1fr)] sm:grid-rows-subgrid sm:row-span-3 sm:gap-y-2",
                  plan?.isPopular
                    ? "border-2 border-sky-500 shadow-md p-[15px]"
                    : "border border-slate-900/10 dark:border-white/15 p-4",
                )}
                key={plan.name}
              >
                {plan?.isPopular && plan?.originalPrice ? (
                  <PlanDiscountRibbon percent={discountPercentage(plan)} />
                ) : null}
                <PlanSummaryColumn
                  className={joinClassNames(
                    "col-start-1 row-start-1 sm:col-auto sm:row-auto",
                  )}
                >
                  <Row justifySm="center" gap="2">
                    {plan.icon}
                    <PlanSubtitle>
                      <Trans
                        id="J_hVSQ"
                        /* {0} */ values={{
                          0: plan.name,
                        }}
                      />
                    </PlanSubtitle>
                  </Row>
                  <Stack space="2">
                    {plan?.originalPrice ? (
                      <Stack space="1">
                        <PlanPriceRow>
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
                          <OriginalPriceText>
                            ${plan.originalPrice}
                            <PriceStrikeLine />
                          </OriginalPriceText>
                        </PlanPriceRow>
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
                    <PlanCountdown promotion={promotion} />
                  ) : null}
                </PlanSummaryColumn>
                <ThemedButton
                  data-element-id="pricing-plan-buy-button"
                  group
                  className="col-span-2 row-start-2 sm:col-auto sm:row-auto"
                  theme={plan?.isPopular ? "blue" : "slate"}
                  onClick={() => handleRememberPageLocale(plan)}
                >
                  <PlanArrowIcon />
                  <Trans id="jlui7X" /* Buy */ />
                  {plan.name}
                </ThemedButton>
                <PlanPriceNote>
                  <PlanFeaturesHeading>
                    {i18n._(plan.featuresHeading)}
                  </PlanFeaturesHeading>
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
                          <PlanFeatureIcon />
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
                          <PlanLogoRow>
                            {feature.logos.map((logo, index) => (
                              <PlanLogoFrame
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
                              </PlanLogoFrame>
                            ))}
                          </PlanLogoRow>
                        ) : null}
                      </Stack>
                    ))}
                  </Stack>
                </PlanPriceNote>
              </PricingPlanItemFrame>
            ))}
          </ResponsiveGrid>
          <PlanFootnotes>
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
          </PlanFootnotes>
        </Stack>
        <LicenseGuarantees />
      </PlanCardColumn>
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
