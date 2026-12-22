import "../SettingsPanel.jsx";
import { formatLocalizedDate } from "../ChatUtilities.jsx";
import {
  LIMIT_RULE_TYPE,
  LIMIT_BY,
  LIMIT_TIME_UNIT,
} from "../providers/UsageLimitUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function UsageLimitRuleRow({ entity, rule, isFirstOfMetric }) {
  const { i18n, _ } = useLingui();
  const metricLabel = (({ rule, entity, i18n }) =>
    rule.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME
      ? entity === LIMIT_BY.PLUGIN
        ? i18n._({
            id: "9rnFEa" /* Calls */,
          })
        : i18n._({
            id: "PWfg7v" /* Requests */,
          })
      : rule.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME
        ? i18n._({
            id: "wQoVcC" /* Characters */,
          })
        : rule.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME
          ? i18n._({
              id: "6RDwJM" /* Tokens */,
            })
          : undefined)({
    rule,
    entity: entity.entity,
    i18n,
  });
  const number = Math.min(Math.max(rule.percentage, 0), 100);
  return (
    <tr
      className={
        isFirstOfMetric ? "border-t border-slate-100 dark:border-white/5" : ""
      }
    >
      <td className="p-3 text-sm font-medium text-slate-900 dark:text-white">
        {isFirstOfMetric ? metricLabel : null}
      </td>
      <td className="p-3 text-sm text-slate-600 dark:text-slate-300">
        <Stack mx="auto" fullWidth className="max-w-2xl">
          <SplitRow className="items-baseline" gap="3" align="none">
            <Row minZero className="items-baseline" gapX="2" align="none">
              <Text minZero truncate>
                <Text weight="medium" tone="strong">
                  {rule.used.toLocaleString()}
                </Text>{" "}
                {"/ "}
                {rule.quantity.toLocaleString()}
              </Text>
              <Text noShrink nowrap tone="soft">
                {(({ rule, i18n }) => {
                  const NumberResult = Number(rule.timeValue);
                  if (rule.timeUnit === LIMIT_TIME_UNIT.HOUR) {
                    return i18n._({
                      id: "I2Ti3-" /* every {timeValue} hours */,
                      values: {
                        timeValue: NumberResult,
                      },
                    });
                  }
                  if (rule.timeUnit === LIMIT_TIME_UNIT.DAY) {
                    return i18n._({
                      id: "yV35ro" /* every {timeValue} days */,
                      values: {
                        timeValue: NumberResult,
                      },
                    });
                  }
                  return i18n._({
                    id: "Mj0b8S" /* every {timeValue} months */,
                    values: {
                      timeValue: NumberResult,
                    },
                  });
                })({
                  rule,
                  i18n,
                })}
              </Text>
            </Row>
            <Text
              weight="medium"
              noShrink
              className={joinClassNames(
                number >= 100
                  ? "text-red-600"
                  : "text-slate-900 dark:text-white",
              )}
            >
              {number > 0 ? `${Math.max(1, Math.floor(number))}%` : "0%"}
            </Text>
          </SplitRow>
          <div
            className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/20"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={number}
            aria-label={_({
              id: "jjWoCL" /* {metricLabel} usage */,
              values: {
                metricLabel,
              },
            })}
          >
            <Stack
              rounded="full"
              fullHeight
              className={joinClassNames(
                "transition-all",
                number >= 100
                  ? "bg-red-500"
                  : number >= 80
                    ? "bg-yellow-500"
                    : "bg-green-500",
              )}
              style={{
                width: `${number}%`,
              }}
            />
          </div>
        </Stack>
      </td>
      <td className="p-3 text-start text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
        {rule.resetAt
          ? formatLocalizedDate(new Date(rule.resetAt), "PPp")
          : "—"}
      </td>
    </tr>
  );
}
