import { TrashIcon } from "../icons/TrashIcon.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { limitRuleTypeOptions, limitTimeUnits } from "../Agents.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { LINK_BUTTON_CLASS } from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  LIMIT_CHECK_IN,
  MAX_TIME_VALUE_BY_UNIT,
  LIMIT_TIME_UNIT,
  createLimitRule,
} from "../providers/UsageLimitUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Button } from "../components/ui/Button.jsx";
export function AdminLimitsRuleItemView({
  rules,
  setRules,
  supportedLimitTypes,
  disabled,
}) {
  let { i18n, _: _ } = useLingui(),
    filtered = limitRuleTypeOptions.filter((limitRuleTypeOption) =>
      supportedLimitTypes.includes(limitRuleTypeOption.limitBy),
    ),
    filtered2 = rules.filter((rule) =>
      supportedLimitTypes.includes(rule.limitBy),
    ),
    found =
      filtered.find(
        (item) => !rules.some((rule) => rule.limitBy === item.limitBy),
      ) || filtered[0],
    callback = (value) => {
      setRules((previousRules) =>
        previousRules.map((previousRule) =>
          previousRule.id === value.id ? value : previousRule,
        ),
      );
    };
  return (
    <Stack space="2">
      {filtered2.map((item) => (
        <WrappingRow
          data-element-id="admin-limits-rule-item"
          data-element-key={item.id}
          align="center"
          gap="2"
          key={item.id}
        >
          <div className="w-28 shrink-0">
            <StyledTextInput
              data-element-id="admin-limits-rule-quantity-input"
              type="number"
              aria-label={_({
                id: "VbWX2u",
              })}
              value={item.quantity}
              onChange={(event) =>
                callback({
                  ...item,
                  quantity: event.target.value,
                })
              }
              disabled={disabled}
              required={true}
              min={1}
            />
          </div>
          <label className="grow min-w-0 w-36">
            <ScreenReaderText>
              <Trans id="CgohER" />
            </ScreenReaderText>
            <PrefixedSelect
              data-element-id="admin-limits-rule-type-select"
              value={item.limitBy}
              onChange={(event) =>
                (({ rule, limitBy }) => {
                  let found2 = limitRuleTypeOptions.find(
                    (limitRuleTypeOption) =>
                      limitRuleTypeOption.limitBy === limitBy,
                  );
                  callback({
                    ...rule,
                    limitBy,
                    limitCheckIn: found2.limitCheckIn,
                    timeUnit: rule.timeUnit || limitTimeUnits[0],
                  });
                })({
                  rule: item,
                  limitBy: event.target.value,
                })
              }
              disabled={disabled}
              options={filtered.map((item2) => ({
                value: item2.limitBy,
                label: i18n._(item2.label),
              }))}
            />
          </label>
          {item.limitCheckIn === LIMIT_CHECK_IN.PERIOD ? (
            <>
              <Text scale="sm" className="text-slate-600">
                <Trans id="m8lilg" />
              </Text>
              <div className="w-20 shrink-0">
                <StyledTextInput
                  data-element-id="admin-limits-rule-period-input"
                  type="number"
                  aria-label={_({
                    id: "W9ltLT",
                  })}
                  value={item.timeValue}
                  onChange={(event) =>
                    callback({
                      ...item,
                      timeValue: event.target.value,
                    })
                  }
                  disabled={disabled}
                  required={true}
                  min={1}
                  max={MAX_TIME_VALUE_BY_UNIT[item.timeUnit]}
                />
              </div>
              <FieldLabel className="w-28" fixed>
                <ScreenReaderText>
                  <Trans id="D6Omt7" />
                </ScreenReaderText>
                <PrefixedSelect
                  data-element-id="admin-limits-rule-period-unit-select"
                  value={item.timeUnit}
                  onChange={(event) =>
                    callback({
                      ...item,
                      timeUnit: event.target.value,
                    })
                  }
                  disabled={disabled}
                  options={limitTimeUnits.map((limitTimeUnit) => ({
                    value: limitTimeUnit,
                    label: (({ unit, timeValue }) => {
                      let NumberResult = Number(timeValue);
                      return unit === LIMIT_TIME_UNIT.HOUR
                        ? _({
                            id: "wlYdUk",
                            values: {
                              count: NumberResult,
                            },
                          })
                        : unit === LIMIT_TIME_UNIT.DAY
                          ? _({
                              id: "Vmvp5H",
                              values: {
                                count: NumberResult,
                              },
                            })
                          : unit === LIMIT_TIME_UNIT.MONTH
                            ? _({
                                id: "pyg9p5",
                                values: {
                                  count: NumberResult,
                                },
                              })
                            : unit;
                    })({
                      unit: limitTimeUnit,
                      timeValue: item.timeValue,
                    }),
                  }))}
                />
              </FieldLabel>
            </>
          ) : null}
          <Button
            data-element-id="admin-limits-rule-remove-button"
            type="button"
            disabled={disabled}
            onClick={() =>
              setRules((previousRules) =>
                previousRules.filter(
                  (previousRule) => previousRule.id !== item.id,
                ),
              )
            }
            rounded="xl"
            layout="rowCenter"
            transition="colors"
            padding="chip"
            noShrink
            className="h-11 min-w-11 text-slate-500 hover:text-red-600 hover:bg-red-50"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "cnGeoo",
            })}
          >
            <TrashIcon className="w-5 h-5" aria-hidden="true" />
            <ScreenReaderText>
              <Trans id="cnGeoo" />
            </ScreenReaderText>
          </Button>
        </WrappingRow>
      ))}
      <Button
        data-element-id="admin-limits-rule-add-button"
        type="button"
        disabled={disabled}
        onClick={() => {
          setRules((previousRules) => [
            ...previousRules,
            createLimitRule({
              limitBy: found.limitBy,
              limitCheckIn: found.limitCheckIn,
              timeUnit: (({ rules: rules2, limitBy }) => {
                let mapped = rules2
                  .filter((item) => item.limitBy === limitBy)
                  .map((item) => item.timeUnit);
                return (
                  limitTimeUnits.find(
                    (limitTimeUnit) => !mapped.includes(limitTimeUnit),
                  ) || limitTimeUnits[0]
                );
              })({
                rules: previousRules,
                limitBy: found.limitBy,
              }),
              timeValue: found.defaultTimeValue,
              quantity: found.defaultQuantity,
            }),
          ]);
        }}
        layout="inlineRow"
        gap="1"
        className={joinClassNames("py-2", LINK_BUTTON_CLASS)}
      >
        <PlusIcon className="w-4 h-4" />
        <span>
          <Trans id="O8tK4v" />
        </span>
      </Button>
    </Stack>
  );
}
