import { Stack } from "../../shared/ui/Stack.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import {
  PricingPlanItemFrame,
  PlanDiscountRibbon,
  PlanSummaryColumn,
  PlanSubtitle,
  PlanPriceRow,
  OriginalPriceText,
  PlanCountdown,
  PlanArrowIcon,
  PlanPriceNote,
  PlanFeaturesHeading,
  PlanFeatureIcon,
  PlanLogoRow,
  PlanLogoFrame,
  PlanFootnotes,
} from "./PricingPlanItemElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { discountPercentage } from "./discountPercentage.js";
import { Row } from "../../shared/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { formatPrice } from "./PromotionPricingRules.js";
import { PriceStrikeLine } from "./ui/PriceStrikeLine.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { PRICING_TOOLTIP_ID } from "./PricingTooltip.jsx";
import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { BrandLogo } from "./ui/BrandLogo.jsx";
import { LocalizedLink } from "./LocalizedLink.jsx";

export function PricingPlanCards({ plans, i18n, promotion, handleRememberPageLocale }) {
  return (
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
              className={joinClassNames("col-start-1 row-start-1 sm:col-auto sm:row-auto")}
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
                          formatPrice(plan.price).length > 3 ? "text-3xl sm:text-4xl" : "text-4xl",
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
                  <div className="text-center text-4xl font-extrabold">${plan.price}</div>
                )}
              </Stack>
              {plan?.subtitle ? (
                <Paragraph layout="center" scale="sm" tone="bodyLight">
                  {i18n._(plan.subtitle)}
                </Paragraph>
              ) : null}
              {plan?.originalPrice ? <PlanCountdown promotion={promotion} /> : null}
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
              <PlanFeaturesHeading>{i18n._(plan.featuresHeading)}</PlanFeaturesHeading>
              <Stack as="ul" space="1">
                {plan.features.map((feature) => (
                  <Stack as="li" cursor="default" key={feature.name.id}>
                    <Row
                      data-tooltip-id={feature?.tooltip ? PRICING_TOOLTIP_ID : undefined}
                      data-tooltip-content={feature.tooltip ? i18n._(feature.tooltip) : undefined}
                      gap="1"
                      className={joinClassNames(
                        feature?.tooltip ? "underline decoration-dotted decoration-slate-500" : "",
                      )}
                    >
                      <PlanFeatureIcon />
                      <Paragraph scale="sm">
                        {feature.shortName ? (
                          <>
                            <MobileOnlyText>{i18n._(feature.shortName)}</MobileOnlyText>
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
        <Trans id="6INKCX" /* * Price does not include API costs and additional cloud storage */ />{" "}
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
  );
}
