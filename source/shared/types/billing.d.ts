import type { DateValue } from "./attachment";

/** A price from Paddle. The amount is in the smallest unit (cents). */
export interface PaddleAmount {
  amount: string | number;
  currencyCode: string;
}

export interface BillingCycle {
  interval: string;
  frequency: number;
}

/** A cloud plan paid through Paddle. */
export interface PaddleSubscription {
  id: string;
  status: string;
  items: any[];
  scheduledChange?: { action: string; [key: string]: any } | null;
  billingCycle: BillingCycle;
  currentBillingPeriod?: { startsAt: DateValue; endsAt: DateValue } | null;
  nextBilledAt?: DateValue | null;
  currencyCode: string;
  [key: string]: any;
}

/** An older plan paid through Stripe. */
export interface StripeSubscription {
  id: string;
  data: {
    items?: { data: any[] };
    status: string;
    cancel_at_period_end?: boolean;
    plan?: any;
    quantity?: number;
    currency?: string;
    current_period_end?: number;
    [key: string]: any;
  };
  [key: string]: any;
}

/** One line on the invoice preview. */
export interface PlanChangeLineItem {
  productName: string;
  quantity: number;
  proration?: { billingPeriod: { startsAt: DateValue; endsAt: DateValue } } | null;
  totals: { subtotal: any; total: any; currencyCode?: any };
  [key: string]: any;
}

/** What Paddle says a plan change will cost, shown before the user confirms. */
export interface PlanChange {
  immediateTransaction?: { lineItems: PlanChangeLineItem[]; [key: string]: any } | null;
  recurringTransactionDetails?: any;
  updateSummary?: {
    credit: PaddleAmount;
    charge: PaddleAmount;
    result: PaddleAmount & { action?: string };
    [key: string]: any;
  } | null;
  [key: string]: any;
}
