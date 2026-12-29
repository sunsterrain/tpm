import { PlanChangeResult } from "./PlanChangeResult.tsx";
import { CreCard } from "../PaddleSubscriptionCardElements.tsx";
import { Trans } from "@lingui/react";
import { formatPaddleAmount } from "../accountHelpers.ts";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import type { PlanChange } from "../../../shared/types";

export function PlanChangeCostSummary({ planChange }: { planChange: PlanChange }) {
  return (
    <CreCard>
      {planChange.updateSummary!.credit ? (
        <p>
          <Trans
            id="4V3XD5"
            /* Credit for unused time on current plan: <0>{0}</0> */ values={{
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
            id="oo2piC"
            /* Charge for new plan: <0>{0}</0> */ values={{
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
        <Paragraph weight="medium">
          {planChange.updateSummary!.result.action === "credit" ? (
            <Trans
              id="7pz1wv"
              /* Result: A credit of <0>{0}</0> will be added to your account. */ values={{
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
        </Paragraph>
      ) : null}
    </CreCard>
  );
}
