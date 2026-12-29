import type { ComponentProps, MouseEvent, RefObject } from "react";

import { Field } from "../../../shared/ui/Field.tsx";

import { Trans } from "@lingui/react";

import { planIntervalLabels, planIntervalPerLabels } from "../accountHelpers.ts";

import { QuantityStepButton } from "../ui/QuantityStepButton.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import type { I18n } from "@lingui/core";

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
    <div ref={containerRef} className="flex flex-col gap-3">
      <p className="text-sm font-medium">
        <Trans id="Select a plan:" />
      </p>
      <div data-element-id="cloud-sync-subscription-plan-list" className="flex flex-col gap-2">
        {availablePlans.map((plan) => (
          <CloudSyncSubscriptionPlanItem
            data-element-id="cloud-sync-subscription-plan-item"
            data-element-key={plan.priceId}
            selected={selectedPriceID === plan.priceId}
            key={plan.priceId}
          >
            <div className="flex items-center gap-3">
              <Field
                data-element-id="cloud-sync-subscription-plan-input"
                type="radio"
                name={`change-plan-${subscription.id}`}
                value={plan.priceId}
                checked={selectedPriceID === plan.priceId}
                onChange={() => onSelectPlan(plan.priceId)}
                className="shrink-0 accent-blue-600"
              />
              <div className="flex justify-between items-center flex-1 gap-2">
                <span className="flex items-center text-sm font-medium gap-1.5">
                  {formatStoragePlanLabel({
                    i18n,
                    plan,
                  })}
                  {plan.priceId === currentPriceID ? (
                    <CurrentText>
                      <Trans id="Current" />
                    </CurrentText>
                  ) : null}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {plan.allowQuantity && selectedPriceID === plan.priceId && selectedQuantity > 1
                    ? `${plan.unitPrice} x ${selectedQuantity}`
                    : formatStoragePlanPrice({
                        i18n,
                        plan,
                      })}
                </span>
              </div>
            </div>
            {plan.allowQuantity && selectedPriceID === plan.priceId ? (
              <div
                className="flex justify-between items-center gap-2 ms-7 pt-1 border-t border-slate-200 dark:border-white/10"
                data-element-id="cloud-sync-subscription-quantity-panel"
                onClick={(event) => event.preventDefault()}
              >
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  <Trans id="Quantity:" />
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <QuantityStepButton
                      data-element-id="cloud-sync-subscription-quantity-decrease-button"
                      type="button"
                      disabled={selectedQuantity <= 1}
                      onClick={() => changeQuantity(selectedQuantity - 1)}
                    >
                      −
                    </QuantityStepButton>
                    <span className="w-8 text-center text-sm font-medium tabular-nums">
                      {selectedQuantity}
                    </span>
                    <QuantityStepButton
                      data-element-id="cloud-sync-subscription-quantity-increase-button"
                      type="button"
                      disabled={selectedQuantity >= 10}
                      onClick={() => changeQuantity(selectedQuantity + 1)}
                    >
                      +
                    </QuantityStepButton>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    ({selectedQuantity * (plan.storageGB || 1)}
                    {" GB)"}
                  </span>
                </div>
              </div>
            ) : null}
          </CloudSyncSubscriptionPlanItem>
        ))}
      </div>
      <div className="flex justify-end">
        <ThemedButton
          data-element-id="cloud-sync-subscription-plan-next-button"
          onClick={onNext}
          disabled={!selectedPriceID || isCurrentPlanSelected}
        >
          <Trans id="Next" />
        </ThemedButton>
      </div>
    </div>
  );
}

function CloudSyncSubscriptionPlanItem({
  selected,
  ...props
}: Omit<ComponentProps<"label">, "selected"> & { selected: boolean }) {
  return (
    <label
      className={`flex flex-col gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
        selected
          ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50 dark:bg-blue-500/10"
          : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5"
      }`}
      {...props}
    />
  );
}

function CurrentText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-blue-600 dark:text-blue-400 text-[10px] font-medium rounded px-1.5 py-0.5 bg-blue-100 dark:bg-blue-500/20"
      {...props}
    />
  );
}
