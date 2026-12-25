import { Column } from "../../../shared/ui/Column.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import {
  CloudSyncSubscriptionPlanItem,
  CurrentText,
  CloudSyncSubscriptionQuantityPanel,
  SelectedQuantityText,
} from "../CloudSyncPaddleSubscriptionItemElements.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { formatStoragePlanLabel, formatStoragePlanPrice } from "./storagePlanText.js";
import { Text } from "../../../shared/ui/Text.jsx";
import { QuantityStepButton } from "../ui/QuantityStepButton.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";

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
}) {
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
            className={
              selectedPriceID === plan.priceId
                ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50 dark:bg-blue-500/10"
                : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5"
            }
            key={plan.priceId}
          >
            <Row gap="3">
              <input
                data-element-id="cloud-sync-subscription-plan-input"
                type="radio"
                name={`change-plan-${subscription.id}`}
                value={plan.priceId}
                checked={selectedPriceID === plan.priceId}
                onChange={() => onSelectPlan(plan.priceId)}
                className="accent-blue-600 shrink-0"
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
