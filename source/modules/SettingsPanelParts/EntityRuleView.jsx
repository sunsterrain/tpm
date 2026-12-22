import "../SettingsPanel.jsx";
import { joinClassNames, formatLocalizedDate } from "../ChatUtilities.jsx";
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
export function EntityRuleView({ entity, rule, isFirstOfMetric }) {
  let { i18n, _: _ } = useLingui(),
    value = (({ rule: rule2, entity: entity2, i18n: i18n2 }) =>
      rule2.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME
        ? entity2 === LIMIT_BY.PLUGIN
          ? i18n2._({
              id: "9rnFEa",
            })
          : i18n2._({
              id: "PWfg7v",
            })
        : rule2.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME
          ? i18n2._({
              id: "wQoVcC",
            })
          : rule2.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME
            ? i18n2._({
                id: "6RDwJM",
              })
            : undefined)({
      rule,
      entity: entity.entity,
      i18n,
    }),
    number = Math.min(Math.max(rule.percentage, 0), 100);
  return (
    <tr
      className={
        isFirstOfMetric ? "border-t border-slate-100 dark:border-white/5" : ""
      }
    >
      <td className="p-3 text-sm font-medium text-slate-900 dark:text-white">
        {isFirstOfMetric ? value : null}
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
                {(({ rule: rule2, i18n: i18n2 }) => {
                  let NumberResult = Number(rule2.timeValue);
                  return rule2.timeUnit === LIMIT_TIME_UNIT.HOUR
                    ? i18n2._({
                        id: "I2Ti3-",
                        values: {
                          timeValue: NumberResult,
                        },
                      })
                    : rule2.timeUnit === LIMIT_TIME_UNIT.DAY
                      ? i18n2._({
                          id: "yV35ro",
                          values: {
                            timeValue: NumberResult,
                          },
                        })
                      : i18n2._({
                          id: "Mj0b8S",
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
              id: "jjWoCL",
              values: {
                metricLabel: value,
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
