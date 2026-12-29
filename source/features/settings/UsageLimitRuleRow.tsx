import type { ComponentProps } from "react";

import { formatLocalizedDate } from "../../shared/utils/formatLocalizedDate.ts";
import { LIMIT_RULE_TYPE, LIMIT_BY, LIMIT_TIME_UNIT } from "../account/UsageLimitUtilities.ts";
import { useLingui } from "@lingui/react";

import type { UsageLimitRule } from "../../shared/types";
import type { I18n } from "@lingui/core";

interface GetMetricLabelInput {
  rule: UsageLimitRule;
  entity: any;
  i18n: I18n;
}

function getMetricLabel({ rule, entity, i18n }: GetMetricLabelInput) {
  if (rule.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME)
    return entity === LIMIT_BY.PLUGIN ? i18n._("Calls") : i18n._("Requests");
  if (rule.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME) return i18n._("Characters");
  if (rule.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME) return i18n._("Tokens");
  return undefined;
}

function formatRulePeriod({ rule, i18n }: { rule: UsageLimitRule; i18n: I18n }) {
  const numericTimeValue = Number(rule.timeValue);
  if (rule.timeUnit === LIMIT_TIME_UNIT.HOUR) {
    return i18n._("{timeValue, plural, one {per hour} other {every # hours}}", {
      timeValue: numericTimeValue,
    });
  }
  if (rule.timeUnit === LIMIT_TIME_UNIT.DAY) {
    return i18n._("{timeValue, plural, one {per day} other {every # days}}", {
      timeValue: numericTimeValue,
    });
  }
  return i18n._("{timeValue, plural, one {per month} other {every # months}}", {
    timeValue: numericTimeValue,
  });
}

interface UsageLimitRuleRowProps {
  entity: any;
  rule: UsageLimitRule;
  isFirstOfMetric: boolean;
}

export function UsageLimitRuleRow({ entity, rule, isFirstOfMetric }: UsageLimitRuleRowProps) {
  const { i18n, _: translate } = useLingui();
  const metricLabel = getMetricLabel({
    rule,
    entity: entity.entity,
    i18n,
  });
  const percentage = Math.min(Math.max(rule.percentage, 0), 100);
  return (
    <UsageRuleTableRow startsGroup={isFirstOfMetric}>
      <td className="text-slate-900 dark:text-white text-sm font-medium p-3">
        {isFirstOfMetric ? metricLabel : null}
      </td>
      <td className="text-slate-600 dark:text-slate-300 text-sm p-3">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex justify-between items-baseline gap-3">
            <div className="flex min-w-0 items-baseline gap-x-2">
              <span className="min-w-0 truncate">
                <span className="font-medium text-slate-900 dark:text-white">
                  {rule.used.toLocaleString()}
                </span>{" "}
                {"/ "}
                {rule.quantity.toLocaleString()}
              </span>
              <span className="shrink-0 whitespace-nowrap text-slate-500 dark:text-slate-400">
                {formatRulePeriod({
                  rule,
                  i18n,
                })}
              </span>
            </div>
            <span
              className={`font-medium shrink-0 ${percentage >= 100 ? "text-red-600" : "text-slate-900 dark:text-white"}`}
            >
              {percentage > 0 ? `${Math.max(1, Math.floor(percentage))}%` : "0%"}
            </span>
          </div>
          <div
            className="w-full rounded-full mt-1.5 overflow-hidden bg-slate-200 h-2 dark:bg-white/20"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentage}
            aria-label={translate("{metricLabel} usage", {
              metricLabel,
            })}
          >
            <UsageFill
              reached={percentage >= 100}
              nearlyReached={percentage >= 80}
              style={{
                width: `${percentage}%`,
              }}
            />
          </div>
        </div>
      </td>
      <td className="text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap p-3 text-start">
        {rule.resetAt ? formatLocalizedDate(new Date(rule.resetAt), "PPp") : "—"}
      </td>
    </UsageRuleTableRow>
  );
}

function UsageRuleTableRow({
  startsGroup,
  ...props
}: Omit<ComponentProps<"tr">, "startsGroup"> & { startsGroup: boolean }) {
  return (
    <tr className={startsGroup ? "border-t border-slate-100 dark:border-white/5" : ""} {...props} />
  );
}

type UsageFillProps = Omit<ComponentProps<"div">, "reached" | "nearlyReached"> & {
  reached: boolean;
  nearlyReached: boolean;
};

function UsageFill({ reached, nearlyReached, ...props }: UsageFillProps) {
  return (
    <div
      className={`rounded-full h-full transition-all ${reached ? "bg-red-500" : nearlyReached ? "bg-yellow-500" : "bg-green-500"}`}
      {...props}
    />
  );
}
