import "../SettingsPanel.jsx";
import { joinClassNames, formatLocalizedDate } from "../ChatUtilities.jsx";
import {
  LIMIT_RULE_TYPE,
  LIMIT_BY,
  LIMIT_TIME_UNIT,
} from "../providers/UsageLimitUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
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
            : void 0)({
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
        <div className="mx-auto w-full max-w-2xl">
          <Stack
            layout="row"
            justify="between"
            gap="3"
            className="items-baseline"
          >
            <div className="flex min-w-0 items-baseline gap-x-2">
              <Text as="span" truncate className="min-w-0">
                <Text as="span" tone="strong" weight="medium">
                  {rule.used.toLocaleString()}
                </Text>{" "}
                {"/ "}
                {rule.quantity.toLocaleString()}
              </Text>
              <Text as="span" tone="soft" noShrink nowrap>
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
            </div>
            <span
              className={joinClassNames(
                "shrink-0 font-medium",
                number >= 100
                  ? "text-red-600"
                  : "text-slate-900 dark:text-white",
              )}
            >
              {number > 0 ? `${Math.max(1, Math.floor(number))}%` : "0%"}
            </span>
          </Stack>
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
            <div
              className={joinClassNames(
                "h-full rounded-full transition-all",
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
        </div>
      </td>
      <td className="p-3 text-start text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
        {rule.resetAt
          ? formatLocalizedDate(new Date(rule.resetAt), "PPp")
          : "—"}
      </td>
    </tr>
  );
}
