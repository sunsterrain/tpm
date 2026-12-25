import { TrashIcon } from "../icons/TrashIcon.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { limitRuleTypeOptions, limitTimeUnits } from "../Agents.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { LINK_BUTTON_CLASS } from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import {
  LIMIT_CHECK_IN,
  MAX_TIME_VALUE_BY_UNIT,
  LIMIT_TIME_UNIT,
  createLimitRule,
} from "../providers/UsageLimitUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Label } from "../components/ui/Label.jsx";
export function AdminLimitsRuleItem({
  rules,
  setRules,
  supportedLimitTypes,
  disabled,
}) {
  const { i18n, _ } = useLingui();
  const filtered = limitRuleTypeOptions.filter((limitRuleTypeOption) =>
    supportedLimitTypes.includes(limitRuleTypeOption.limitBy),
  );
  const filtered2 = rules.filter((rule) =>
    supportedLimitTypes.includes(rule.limitBy),
  );
  const found =
    filtered.find(
      (item) => !rules.some((rule) => rule.limitBy === item.limitBy),
    ) || filtered[0];
  const updateRules = (updatedRule) => {
    setRules((previousRules) =>
      previousRules.map((previousRule) =>
        previousRule.id === updatedRule.id ? updatedRule : previousRule,
      ),
    );
  };
  return (
    <Stack space="2">
      {filtered2.map((rule) => (
        <WrappingRow
          data-element-id="admin-limits-rule-item"
          data-element-key={rule.id}
          align="center"
          gap="2"
          key={rule.id}
        >
          <div className="w-28 shrink-0">
            <StyledTextInput
              data-element-id="admin-limits-rule-quantity-input"
              type="number"
              aria-label={_({
                id: "VbWX2u" /* Quantity */,
              })}
              value={rule.quantity}
              onChange={(event) =>
                updateRules({
                  ...rule,
                  quantity: event.target.value,
                })
              }
              disabled={disabled}
              required={true}
              min={1}
            />
          </div>
          <Label minZero growToFill className="w-36">
            <ScreenReaderText>
              <Trans id="CgohER" /* Rule type */ />
            </ScreenReaderText>
            <PrefixedSelect
              data-element-id="admin-limits-rule-type-select"
              value={rule.limitBy}
              onChange={(event) =>
                (({ rule, limitBy }) => {
                  const found = limitRuleTypeOptions.find(
                    (limitRuleTypeOption) =>
                      limitRuleTypeOption.limitBy === limitBy,
                  );
                  updateRules({
                    ...rule,
                    limitBy,
                    limitCheckIn: found.limitCheckIn,
                    timeUnit: rule.timeUnit || limitTimeUnits[0],
                  });
                })({
                  rule,
                  limitBy: event.target.value,
                })
              }
              disabled={disabled}
              options={filtered.map((option) => ({
                value: option.limitBy,
                label: i18n._(option.label),
              }))}
            />
          </Label>
          {rule.limitCheckIn === LIMIT_CHECK_IN.PERIOD ? (
            <>
              <Text scale="sm" tone="captionSlate">
                <Trans id="m8lilg" /* every */ />
              </Text>
              <Box noShrink w="20">
                <StyledTextInput
                  data-element-id="admin-limits-rule-period-input"
                  type="number"
                  aria-label={_({
                    id: "W9ltLT" /* Period length */,
                  })}
                  value={rule.timeValue}
                  onChange={(event) =>
                    updateRules({
                      ...rule,
                      timeValue: event.target.value,
                    })
                  }
                  disabled={disabled}
                  required={true}
                  min={1}
                  max={MAX_TIME_VALUE_BY_UNIT[rule.timeUnit]}
                />
              </Box>
              <FieldLabel className="w-28" fixed>
                <ScreenReaderText>
                  <Trans id="D6Omt7" /* Period unit */ />
                </ScreenReaderText>
                <PrefixedSelect
                  data-element-id="admin-limits-rule-period-unit-select"
                  value={rule.timeUnit}
                  onChange={(event) =>
                    updateRules({
                      ...rule,
                      timeUnit: event.target.value,
                    })
                  }
                  disabled={disabled}
                  options={limitTimeUnits.map((limitTimeUnit) => ({
                    value: limitTimeUnit,
                    label: (({ unit, timeValue }) => {
                      const NumberResult = Number(timeValue);
                      if (unit === LIMIT_TIME_UNIT.HOUR) {
                        return _({
                          id: "wlYdUk" /* hours */,
                          values: {
                            count: NumberResult,
                          },
                        });
                      }
                      if (unit === LIMIT_TIME_UNIT.DAY) {
                        return _({
                          id: "Vmvp5H" /* days */,
                          values: {
                            count: NumberResult,
                          },
                        });
                      }
                      if (unit === LIMIT_TIME_UNIT.MONTH) {
                        return _({
                          id: "pyg9p5" /* months */,
                          values: {
                            count: NumberResult,
                          },
                        });
                      }
                      return unit;
                    })({
                      unit: limitTimeUnit,
                      timeValue: rule.timeValue,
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
                  (previousRule) => previousRule.id !== rule.id,
                ),
              )
            }
            rounded="xl"
            layout="rowCenter"
            transition="colors"
            padding="chip"
            noShrink
            tone="slateMuted"
            h="11"
            hoverTone="danger"
            className="min-w-11 hover:bg-red-50"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "cnGeoo" /* Delete */,
            })}
          >
            <TrashIcon className="w-5 h-5" aria-hidden="true" />
            <ScreenReaderText>
              <Trans id="cnGeoo" /* Delete */ />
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
              timeUnit: (({ rules, limitBy }) => {
                const mapped = rules
                  .filter((rule) => rule.limitBy === limitBy)
                  .map((rule) => rule.timeUnit);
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
        padding="y2"
        className={joinClassNames(LINK_BUTTON_CLASS)}
      >
        <PlusIcon className="w-4 h-4" />
        <span>
          <Trans id="O8tK4v" /* Add rule */ />
        </span>
      </Button>
    </Stack>
  );
}
