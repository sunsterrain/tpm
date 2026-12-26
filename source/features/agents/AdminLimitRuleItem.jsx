import { tooltip } from "../../shared/ui/tooltip.ts";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { Label } from "../../shared/ui/Label.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Trans, useLingui } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { limitRuleTypeOptions, limitTimeUnits } from "./agentsPageHelpers.ts";
import {
  LIMIT_CHECK_IN,
  MAX_TIME_VALUE_BY_UNIT,
  LIMIT_TIME_UNIT,
} from "../account/UsageLimitUtilities.ts";
import { Text } from "../../shared/ui/Text.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { AdminLimitsRuleRemoveButton } from "./AdminLimitsRuleRemoveButton.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

export function AdminLimitRuleItem({
  rule,
  updateRules,
  disabled,
  matchingLimitRuleTypeOptions,
  setRules,
}) {
  const { _, i18n } = useLingui();
  return (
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
          onChange={(event) => {
            const createRuleForLimitType = ({ rule, limitBy }) => {
              const matchingLimitRuleTypeOption = limitRuleTypeOptions.find(
                (limitRuleTypeOption) => limitRuleTypeOption.limitBy === limitBy,
              );
              updateRules({
                ...rule,
                limitBy,
                limitCheckIn: matchingLimitRuleTypeOption.limitCheckIn,
                timeUnit: rule.timeUnit || limitTimeUnits[0],
              });
            };
            return createRuleForLimitType({
              rule,
              limitBy: event.target.value,
            });
          }}
          disabled={disabled}
          options={matchingLimitRuleTypeOptions.map((option) => ({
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
              options={limitTimeUnits.map((limitTimeUnit) => {
                const formatTimeUnitLabel = ({ unit, timeValue }) => {
                  const numericTimeValue = Number(timeValue);
                  if (unit === LIMIT_TIME_UNIT.HOUR) {
                    return _({
                      id: "wlYdUk" /* hours */,
                      values: {
                        count: numericTimeValue,
                      },
                    });
                  }
                  if (unit === LIMIT_TIME_UNIT.DAY) {
                    return _({
                      id: "Vmvp5H" /* days */,
                      values: {
                        count: numericTimeValue,
                      },
                    });
                  }
                  if (unit === LIMIT_TIME_UNIT.MONTH) {
                    return _({
                      id: "pyg9p5" /* months */,
                      values: {
                        count: numericTimeValue,
                      },
                    });
                  }
                  return unit;
                };
                return {
                  value: limitTimeUnit,
                  label: formatTimeUnitLabel({
                    unit: limitTimeUnit,
                    timeValue: rule.timeValue,
                  }),
                };
              })}
            />
          </FieldLabel>
        </>
      ) : null}
      <AdminLimitsRuleRemoveButton
        data-element-id="admin-limits-rule-remove-button"
        type="button"
        disabled={disabled}
        onClick={() =>
          setRules((previousRules) =>
            previousRules.filter((previousRule) => previousRule.id !== rule.id),
          )
        }
        {...tooltip(
          _({
            id: "cnGeoo" /* Delete */,
          }),
        )}
      >
        <TrashIcon className="w-5 h-5" aria-hidden="true" />
        <ScreenReaderText>
          <Trans id="cnGeoo" /* Delete */ />
        </ScreenReaderText>
      </AdminLimitsRuleRemoveButton>
    </WrappingRow>
  );
}
