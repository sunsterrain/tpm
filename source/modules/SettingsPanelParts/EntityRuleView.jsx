import "../SettingsPanel.jsx";
import { joinClassNames, formatLocalizedDate } from "../ChatUtilities.jsx";
import {
  LIMIT_RULE_TYPE,
  LIMIT_BY,
  LIMIT_TIME_UNIT,
} from "../providers/UsageLimitUtilities.jsx";
import { useLingui } from "@lingui/react";
export function EntityRuleView({ entity, rule, isFirstOfMetric }) {
  let { i18n, _: n } = useLingui(),
    d = (({ rule: e, entity: t, i18n: s }) =>
      e.limitBy === LIMIT_RULE_TYPE.MESSAGES_BY_TIME
        ? t === LIMIT_BY.PLUGIN
          ? s._({
              id: "9rnFEa",
            })
          : s._({
              id: "PWfg7v",
            })
        : e.limitBy === LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME
          ? s._({
              id: "wQoVcC",
            })
          : e.limitBy === LIMIT_RULE_TYPE.TOKENS_BY_TIME
            ? s._({
                id: "6RDwJM",
              })
            : void 0)({
      rule,
      entity: entity.entity,
      i18n,
    }),
    o = Math.min(Math.max(rule.percentage, 0), 100);
  return (
    <tr
      className={
        isFirstOfMetric ? "border-t border-slate-100 dark:border-white/5" : ""
      }
    >
      <td className="p-3 text-sm font-medium text-slate-900 dark:text-white">
        {isFirstOfMetric ? d : null}
      </td>
      <td className="p-3 text-sm text-slate-600 dark:text-slate-300">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-x-2">
              <span className="min-w-0 truncate">
                <span className="font-medium text-slate-900 dark:text-white">
                  {rule.used.toLocaleString()}
                </span>{" "}
                {"/ "}
                {rule.quantity.toLocaleString()}
              </span>
              <span className="shrink-0 whitespace-nowrap text-slate-500 dark:text-slate-400">
                {(({ rule: e, i18n: t }) => {
                  let s = Number(e.timeValue);
                  return e.timeUnit === LIMIT_TIME_UNIT.HOUR
                    ? t._({
                        id: "I2Ti3-",
                        values: {
                          timeValue: s,
                        },
                      })
                    : e.timeUnit === LIMIT_TIME_UNIT.DAY
                      ? t._({
                          id: "yV35ro",
                          values: {
                            timeValue: s,
                          },
                        })
                      : t._({
                          id: "Mj0b8S",
                          values: {
                            timeValue: s,
                          },
                        });
                })({
                  rule,
                  i18n,
                })}
              </span>
            </div>
            <span
              className={joinClassNames(
                "shrink-0 font-medium",
                o >= 100 ? "text-red-600" : "text-slate-900 dark:text-white",
              )}
            >
              {o > 0 ? `${Math.max(1, Math.floor(o))}%` : "0%"}
            </span>
          </div>
          <div
            className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/20"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={o}
            aria-label={n({
              id: "jjWoCL",
              values: {
                metricLabel: d,
              },
            })}
          >
            <div
              className={joinClassNames(
                "h-full rounded-full transition-all",
                o >= 100
                  ? "bg-red-500"
                  : o >= 80
                    ? "bg-yellow-500"
                    : "bg-green-500",
              )}
              style={{
                width: `${o}%`,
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
