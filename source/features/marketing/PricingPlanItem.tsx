import type { Translate } from "../../shared/types";
import { PlanExpandArrow } from "./PricingPlanItemElements.tsx";
import { PricingPlanCards } from "./PricingPlanCards.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { LicenseGuarantees } from "./LicenseGuarantees.tsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.tsx";

import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { Trans } from "@lingui/react";
import { PricingSaleHeadlinePanel } from "./PricingSaleHeadlinePanel.tsx";
import { PlansRenderBuyButton } from "./PlansRenderBuyButton.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";

import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";

import { Box } from "../../shared/ui/Box.tsx";

import {
  PlanBottomLine,
  PlanCardColumn,
  PlanTopGlow,
  PlanTopLine,
  PlanWordmark,
  ReviewsRow,
} from "./PricingPlanItemElements.tsx";
import type { getActivePromotion } from "./PromotionPricingRules.ts";
import type { I18n } from "@lingui/core";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface PricingPlanItemProps {
  showBranding: boolean;
  translate: Translate;
  campaign: { percentOff: any; code: any; endDate: any; endDateShort: any } | null;
  plans: Record<string, any>[];
  i18n: I18n;
  promotion: ReturnType<typeof getActivePromotion>;
  handleRememberPageLocale: (plan: Record<string, any>) => void;
  onChangeLicenseKey: (event?: MouseEvent<HTMLButtonElement>) => void;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
}

export function PricingPlanItem({
  showBranding,
  translate,
  campaign,
  plans,
  i18n,
  promotion,
  handleRememberPageLocale,
  onChangeLicenseKey,
  isExpanded,
  setIsExpanded,
}: PricingPlanItemProps) {
  return (
    <section>
      <PlanCardColumn>
        <PlanTopGlow />
        <PlanTopLine />
        <PlanBottomLine />
        <CenteredRow justifySm={showBranding ? "between" : undefined}>
          {showBranding ? (
            <PlanWordmark>
              <Box
                as="img"
                src="/logo.png"
                alt="TypingMind"
                width="100"
                height="100"
                box="7"
                rounded="lg"
              />
              <Text scale="lg" weight="bold">
                Typing
                <Text tone="link">Mind</Text>
              </Text>
            </PlanWordmark>
          ) : null}
          <ReviewsRow>
            <Box
              as="img"
              src="/assets/onboarding/four-half-stars-trustpilot.svg"
              alt={translate({
                id: "QuiHOK" /* 4.6 stars */,
              })}
              width="512"
              height="96"
              h="4"
              w="auto"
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
          <DialogHeading scale="xl3" textSizeSm="4xl">
            <Trans id="Wc4YZZ" /* Get a lifetime license */ />
          </DialogHeading>
          <Box tone="bodyLight" textSize="base" textAlign="center">
            <div>
              <Trans id="4KL39D" /* Buy once, use forever */ />
            </div>
            {campaign ? <PricingSaleHeadlinePanel campaign={campaign} /> : null}
          </Box>
        </Stack>
        <PricingPlanCards
          plans={plans}
          i18n={i18n}
          promotion={promotion}
          handleRememberPageLocale={handleRememberPageLocale}
        />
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
              <KeyIcon size="3.5" />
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
            <PlanExpandArrow expanded={isExpanded} />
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
