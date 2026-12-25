import { planIntervalLabels, planIntervalPerLabels } from "../accountHelpers.js";

export function formatStoragePlanPrice({ i18n, plan }) {
  const planIntervalPerLabel = planIntervalPerLabels[plan?.interval];
  return planIntervalPerLabel && plan?.unitPrice
    ? i18n._(planIntervalPerLabel, {
        price: plan.unitPrice,
      })
    : plan?.displayPrice;
}

export function formatStoragePlanLabel({ i18n, plan }) {
  const planIntervalLabel = planIntervalLabels[plan?.interval];
  return planIntervalLabel && plan?.storageGB
    ? i18n._(planIntervalLabel, {
        storageGB: plan.storageGB,
      })
    : plan?.label;
}
