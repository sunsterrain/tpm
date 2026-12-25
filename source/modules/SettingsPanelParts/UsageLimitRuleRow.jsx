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
import { Box } from "../components/ui/Box.jsx";
import { TableCell } from "../components/ui/TableCell.jsx";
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
      <TableCell tone="strong" scale="sm" weight="medium" padding="3">
        {isFirstOfMetric ? metricLabel : null}
      </TableCell>
      <TableCell tone="bodyLight" scale="sm" padding="3">
        <Stack mx="auto" fullWidth maxWidth="2xl">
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
              tone={number >= 100 ? "red" : "strong"}
            >
              {number > 0 ? `${Math.max(1, Math.floor(number))}%` : "0%"}
            </Text>
          </SplitRow>
          <Box
            fullWidth
            rounded="full"
            mt="1.5"
            overflow="hidden"
            fill="slatePlain"
            className="h-2 dark:bg-white/20"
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
              transition="all"
              className={joinClassNames(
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
          </Box>
        </Stack>
      </TableCell>
      <TableCell tone="bodyLight" scale="sm" layout="start" nowrap padding="3">
        {rule.resetAt
          ? formatLocalizedDate(new Date(rule.resetAt), "PPp")
          : "—"}
      </TableCell>
    </tr>
  );
}
