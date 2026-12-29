import type { I18n } from "@lingui/core";
import { planIntervalLabels, planIntervalPerLabels } from "../accountHelpers.ts";

export function formatStoragePlanPrice({ i18n, plan }: { i18n: I18n; plan: Record<string, any> }) {
  const planIntervalPerLabel = planIntervalPerLabels[plan?.interval];
  return planIntervalPerLabel && plan?.unitPrice
    ? i18n._(planIntervalPerLabel, {
        price: plan.unitPrice,
      })
    : plan?.displayPrice;
}

export function formatStoragePlanLabel({ i18n, plan }: { i18n: I18n; plan: Record<string, any> }) {
  const planIntervalLabel = planIntervalLabels[plan?.interval];
  return planIntervalLabel && plan?.storageGB
    ? i18n._(planIntervalLabel, {
        storageGB: plan.storageGB,
      })
    : plan?.label;
}
