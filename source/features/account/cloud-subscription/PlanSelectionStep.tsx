import { Field } from "../../../shared/ui/Field.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import {
  CloudSyncSubscriptionPlanItem,
  CurrentText,
  CloudSyncSubscriptionQuantityPanel,
  SelectedQuantityText,
} from "../PaddleSubscriptionCardElements.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { planIntervalLabels, planIntervalPerLabels } from "../accountHelpers.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import { QuantityStepButton } from "../ui/QuantityStepButton.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import type { I18n } from "@lingui/core";
import type { MouseEvent, RefObject } from "react";

function formatStoragePlanPrice({ i18n, plan }: { i18n: I18n; plan: Record<string, any> }) {
  const planIntervalPerLabel = planIntervalPerLabels[plan?.interval];
  return planIntervalPerLabel && plan?.unitPrice
    ? i18n._(planIntervalPerLabel, {
        price: plan.unitPrice,
      })
    : plan?.displayPrice;
}

function formatStoragePlanLabel({ i18n, plan }: { i18n: I18n; plan: Record<string, any> }) {
  const planIntervalLabel = planIntervalLabels[plan?.interval];
  return planIntervalLabel && plan?.storageGB
    ? i18n._(planIntervalLabel, {
        storageGB: plan.storageGB,
      })
    : plan?.label;
}

interface PlanSelectionStepProps {
  containerRef: RefObject<HTMLDivElement | null>;
  availablePlans: Record<string, any>[];
  selectedPriceID: string | null;
  subscription: any;
  onSelectPlan: (priceId: string) => void;
  currentPriceID: string;
  i18n: I18n;
  selectedQuantity: number;
  changeQuantity: (nextQuantity: number) => void;
  isCurrentPlanSelected: boolean;
  onNext: (event: MouseEvent<any>) => void;
}

/** First step of changing plan: pick a storage plan and how many. */
export function PlanSelectionStep({
  containerRef,
  availablePlans,
  selectedPriceID,
  subscription,
  onSelectPlan,
  currentPriceID,
  i18n,
  selectedQuantity,
  changeQuantity,
  isCurrentPlanSelected,
  onNext,
}: PlanSelectionStepProps) {
  return (
    <Column ref={containerRef} gap="3">
      <Paragraph scale="sm" weight="medium">
        <Trans id="lS-PQK" /* Select a plan: */ />
      </Paragraph>
      <Column data-element-id="cloud-sync-subscription-plan-list" gap="2">
        {availablePlans.map((plan) => (
          <CloudSyncSubscriptionPlanItem
            data-element-id="cloud-sync-subscription-plan-item"
            data-element-key={plan.priceId}
            selected={selectedPriceID === plan.priceId}
            key={plan.priceId}
          >
            <Row gap="3">
              <Field
                data-element-id="cloud-sync-subscription-plan-input"
                type="radio"
                name={`change-plan-${subscription.id}`}
                value={plan.priceId}
                checked={selectedPriceID === plan.priceId}
                onChange={() => onSelectPlan(plan.priceId)}
                noShrink
                className="accent-blue-600"
              />
              <SplitRow grow gap="2">
                <InlineRow scale="sm" weight="medium" gap="1.5">
                  {formatStoragePlanLabel({
                    i18n,
                    plan,
                  })}
                  {plan.priceId === currentPriceID ? (
                    <CurrentText>
                      <Trans id="Hp1l6f" /* Current */ />
                    </CurrentText>
                  ) : null}
                </InlineRow>
                <Text scale="sm" tone="soft">
                  {plan.allowQuantity && selectedPriceID === plan.priceId && selectedQuantity > 1
                    ? `${plan.unitPrice} x ${selectedQuantity}`
                    : formatStoragePlanPrice({
                        i18n,
                        plan,
                      })}
                </Text>
              </SplitRow>
            </Row>
            {plan.allowQuantity && selectedPriceID === plan.priceId ? (
              <CloudSyncSubscriptionQuantityPanel
                data-element-id="cloud-sync-subscription-quantity-panel"
                onClick={(event) => event.preventDefault()}
              >
                <Text scale="xs" tone="soft">
                  <Trans id="u9tf3r" /* Quantity: */ />
                </Text>
                <Row gap="2">
                  <Row gap="1">
                    <QuantityStepButton
                      data-element-id="cloud-sync-subscription-quantity-decrease-button"
                      type="button"
                      disabled={selectedQuantity <= 1}
                      onClick={() => changeQuantity(selectedQuantity - 1)}
                    >
                      −
                    </QuantityStepButton>
                    <SelectedQuantityText>{selectedQuantity}</SelectedQuantityText>
                    <QuantityStepButton
                      data-element-id="cloud-sync-subscription-quantity-increase-button"
                      type="button"
                      disabled={selectedQuantity >= 10}
                      onClick={() => changeQuantity(selectedQuantity + 1)}
                    >
                      +
                    </QuantityStepButton>
                  </Row>
                  <Text scale="xs" tone="soft">
                    ({selectedQuantity * (plan.storageGB || 1)}
                    {" GB)"}
                  </Text>
                </Row>
              </CloudSyncSubscriptionQuantityPanel>
            ) : null}
          </CloudSyncSubscriptionPlanItem>
        ))}
      </Column>
      <Row justify="end" align="none">
        <ThemedButton
          data-element-id="cloud-sync-subscription-plan-next-button"
          onClick={onNext}
          disabled={!selectedPriceID || isCurrentPlanSelected}
        >
          <Trans id="hXzOVo" /* Next */ />
        </ThemedButton>
      </Row>
    </Column>
  );
}
