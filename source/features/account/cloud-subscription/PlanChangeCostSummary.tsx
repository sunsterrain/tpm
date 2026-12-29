import type { ComponentProps } from "react";

import { PlanChangeResult } from "./PlanChangeResult.tsx";

import { Trans } from "@lingui/react";
import { formatPaddleAmount } from "../accountHelpers.ts";

import type { PlanChange } from "../../../shared/types";

export function PlanChangeCostSummary({ planChange }: { planChange: PlanChange }) {
  return (
    <CreCard>
      {planChange.updateSummary!.credit ? (
        <p>
          <Trans
            id="Credit for unused time on current plan: <0>{0}</0>"
            values={{
              0: formatPaddleAmount(
                planChange.updateSummary!.credit.amount,
                planChange.updateSummary!.credit.currencyCode,
              ),
            }}
            components={{
              0: <strong />,
            }}
          />
        </p>
      ) : null}
      {planChange.updateSummary!.charge ? (
        <p>
          <Trans
            id="Charge for new plan: <0>{0}</0>"
            values={{
              0: formatPaddleAmount(
                planChange.updateSummary!.charge.amount,
                planChange.updateSummary!.charge.currencyCode,
              ),
            }}
            components={{
              0: <strong />,
            }}
          />
        </p>
      ) : null}
      {planChange.updateSummary!.result ? (
        <p className="font-medium">
          {planChange.updateSummary!.result.action === "credit" ? (
            <Trans
              id="Result: A credit of <0>{0}</0> will be added to your account."
              values={{
                0: formatPaddleAmount(
                  planChange.updateSummary!.result.amount,
                  planChange.updateSummary!.result.currencyCode,
                ),
              }}
              components={{
                0: <strong />,
              }}
            />
          ) : (
            <PlanChangeResult planChange={planChange} />
          )}
        </p>
      ) : null}
    </CreCard>
  );
}

function CreCard(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 space-y-1 text-xs mt-1 pt-2 border-t"
      {...props}
    />
  );
}
