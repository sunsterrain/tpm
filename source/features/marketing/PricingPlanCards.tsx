import { PlanFeatureLabel } from "./PricingPlanCardsElements.tsx";
import { PlanPrice } from "./PricingPlanCardsElements.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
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
} from "./PricingPlanItemElements.tsx";
import { discountPercentage } from "./discountPercentage.ts";
import { Row } from "../../shared/ui/Row.tsx";
import { Trans } from "@lingui/react";
import { formatPrice } from "./PromotionPricingRules.ts";
import { PriceStrikeLine } from "./ui/PriceStrikeLine.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PRICING_TOOLTIP_ID } from "./PricingTooltip.tsx";
import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { BrandLogo } from "./ui/BrandLogo.tsx";
import { LocalizedLink } from "./LocalizedLink.tsx";
import type { getActivePromotion } from "./PromotionPricingRules.ts";
import type { I18n } from "@lingui/core";

interface PricingPlanCardsProps {
  plans: Record<string, any>[];
  i18n: I18n;
  promotion: ReturnType<typeof getActivePromotion>;
  handleRememberPageLocale: (plan: Record<string, any>) => void;
}

export function PricingPlanCards({
  plans,
  i18n,
  promotion,
  handleRememberPageLocale,
}: PricingPlanCardsProps) {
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
        {plans.map((plan: any) => (
          <PricingPlanItemFrame
            data-element-id="pricing-plan-item"
            data-element-key={plan.id}
            columns="minmax(0,45fr) minmax(0,55fr)"
            gapYSm="2"
            columnsSm="minmax(0,1fr)"
            maxWidthSm="none"
            spanRowsSm="3"
            popular={plan?.isPopular}
            key={plan.name}
          >
            {plan?.isPopular && plan?.originalPrice ? (
              <PlanDiscountRibbon percent={discountPercentage(plan)} />
            ) : null}
            <PlanSummaryColumn
              spanCols="start-1"
              spanRowsSm="auto"
              spanRows="start-1"
              spanColsSm="auto"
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
                      <PlanPrice longPrice={formatPrice(plan.price).length > 3}>
                        ${formatPrice(plan.price)}
                      </PlanPrice>
                      <OriginalPriceText>
                        ${plan.originalPrice}
                        <PriceStrikeLine />
                      </OriginalPriceText>
                    </PlanPriceRow>
                  </Stack>
                ) : (
                  <Box textSize="4xl" textAlign="center" weight="extrabold">
                    ${plan.price}
                  </Box>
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
                {plan.features.map((feature: any) => (
                  <Stack as="li" cursor="default" key={feature.name.id}>
                    <PlanFeatureLabel
                      data-tooltip-id={feature?.tooltip ? PRICING_TOOLTIP_ID : undefined}
                      data-tooltip-content={feature.tooltip ? i18n._(feature.tooltip) : undefined}
                      explained={feature?.tooltip}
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
                    </PlanFeatureLabel>
                    {feature?.logos ? (
                      <PlanLogoRow>
                        {feature.logos.map((logo: any, index: number) => (
                          <PlanLogoFrame
                            box="3.5"
                            hidden={index >= 5}
                            from={index >= 5 ? "flex" : undefined}
                            flex={!(index >= 5)}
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
