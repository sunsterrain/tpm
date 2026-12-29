import { UsageFill } from "./UsageLimitRuleRowElements.tsx";
import { UsageRuleTableRow } from "./UsageLimitRuleRowElements.tsx";
import { formatLocalizedDate } from "../../shared/utils/formatLocalizedDate.ts";
import { LIMIT_RULE_TYPE, LIMIT_BY, LIMIT_TIME_UNIT } from "../account/UsageLimitUtilities.ts";
import { useLingui } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import { FileTableCell } from "../../shared/ui/common/FileTableCell.tsx";
import {
  EveryHoursRow,
  UsageLimitMetricCell,
  UsageLimitTrack,
} from "./UsageLimitRuleRowElements.tsx";
import type { UsageLimitRule } from "../../shared/types";
import type { I18n } from "@lingui/core";

interface GetMetricLabelInput {
  rule: UsageLimitRule;
  entity: any;
  i18n: I18n;
}

function getMetricLabel({ rule, entity, i18n }: GetMetricLabelInput) {
  if (rule.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME)
    return entity === LIMIT_BY.PLUGIN
      ? i18n._({
          id: "9rnFEa" /* Calls */,
        })
      : i18n._({
          id: "PWfg7v" /* Requests */,
        });
  if (rule.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME)
    return i18n._({
      id: "wQoVcC" /* Characters */,
    });
  if (rule.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME)
    return i18n._({
      id: "6RDwJM" /* Tokens */,
    });
  return undefined;
}

function formatRulePeriod({ rule, i18n }: { rule: UsageLimitRule; i18n: I18n }) {
  const numericTimeValue = Number(rule.timeValue);
  if (rule.timeUnit === LIMIT_TIME_UNIT.HOUR) {
    return i18n._({
      id: "I2Ti3-" /* every {timeValue} hours */,
      values: {
        timeValue: numericTimeValue,
      },
    });
  }
  if (rule.timeUnit === LIMIT_TIME_UNIT.DAY) {
    return i18n._({
      id: "yV35ro" /* every {timeValue} days */,
      values: {
        timeValue: numericTimeValue,
      },
    });
  }
  return i18n._({
    id: "Mj0b8S" /* every {timeValue} months */,
    values: {
      timeValue: numericTimeValue,
    },
  });
}

interface UsageLimitRuleRowProps {
  entity: any;
  rule: UsageLimitRule;
  isFirstOfMetric: boolean;
}

export function UsageLimitRuleRow({ entity, rule, isFirstOfMetric }: UsageLimitRuleRowProps) {
  const { i18n, _ } = useLingui();
  const metricLabel = getMetricLabel({
    rule,
    entity: entity.entity,
    i18n,
  });
  const percentage = Math.min(Math.max(rule.percentage, 0), 100);
  return (
    <UsageRuleTableRow startsGroup={isFirstOfMetric}>
      <UsageLimitMetricCell>{isFirstOfMetric ? metricLabel : null}</UsageLimitMetricCell>
      <TableCell tone="bodyLight" scale="sm" padding="3">
        <Stack mx="auto" fullWidth maxWidth="2xl">
          <SplitRow className="items-baseline" gap="3" align="none">
            <EveryHoursRow>
              <Text minZero truncate>
                <Text weight="medium" tone="strong">
                  {rule.used.toLocaleString()}
                </Text>{" "}
                {"/ "}
                {rule.quantity.toLocaleString()}
              </Text>
              <Text noShrink nowrap tone="soft">
                {formatRulePeriod({
                  rule,
                  i18n,
                })}
              </Text>
            </EveryHoursRow>
            <Text weight="medium" noShrink tone={percentage >= 100 ? "red" : "strong"}>
              {percentage > 0 ? `${Math.max(1, Math.floor(percentage))}%` : "0%"}
            </Text>
          </SplitRow>
          <UsageLimitTrack
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentage}
            aria-label={_({
              id: "jjWoCL" /* {metricLabel} usage */,
              values: {
                metricLabel,
              },
            })}
          >
            <UsageFill
              reached={percentage >= 100}
              nearlyReached={percentage >= 80}
              style={{
                width: `${percentage}%`,
              }}
            />
          </UsageLimitTrack>
        </Stack>
      </TableCell>
      <FileTableCell tone="bodyLight" layout="start">
        {rule.resetAt ? formatLocalizedDate(new Date(rule.resetAt), "PPp") : "—"}
      </FileTableCell>
    </UsageRuleTableRow>
  );
}
