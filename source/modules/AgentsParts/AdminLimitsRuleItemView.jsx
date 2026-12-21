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
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack2 } from "../components/layout/Stack.jsx";
import { WrappingRow2 } from "../components/layout/Row.jsx";
import { ScreenReaderOnly } from "../components/text/Text.jsx";
import { AdminLimitsRuleRemoveButton } from "../components/buttons/AdminLimitsRuleRemoveButton.jsx";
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
    <Stack2>
      {filtered2.map((item) => (
        <WrappingRow2
          data-element-id="admin-limits-rule-item"
          data-element-key={item.id}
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
            <ScreenReaderOnly>
              <Trans id="CgohER" />
            </ScreenReaderOnly>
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
            <ReactJsxRuntime.Fragment>
              <span className="text-sm text-slate-600">
                <Trans id="m8lilg" />
              </span>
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
              <label className="w-28 shrink-0">
                <ScreenReaderOnly>
                  <Trans id="D6Omt7" />
                </ScreenReaderOnly>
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
              </label>
            </ReactJsxRuntime.Fragment>
          ) : null}
          <AdminLimitsRuleRemoveButton
            type="button"
            disabled={disabled}
            onClick={() =>
              setRules((previousRules) =>
                previousRules.filter(
                  (previousRule) => previousRule.id !== item.id,
                ),
              )
            }
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "cnGeoo",
            })}
          >
            <TrashIcon className="w-5 h-5" aria-hidden="true" />
            <ScreenReaderOnly>
              <Trans id="cnGeoo" />
            </ScreenReaderOnly>
          </AdminLimitsRuleRemoveButton>
        </WrappingRow2>
      ))}
      <button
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
        className={joinClassNames(
          LINK_BUTTON_CLASS,
          "inline-flex items-center gap-1 py-2",
        )}
      >
        <PlusIcon className="w-4 h-4" />
        <span>
          <Trans id="O8tK4v" />
        </span>
      </button>
    </Stack2>
  );
}
