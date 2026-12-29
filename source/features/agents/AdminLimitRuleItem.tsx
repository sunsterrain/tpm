import { tooltip } from "../../shared/ui/tooltip.ts";

import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Trans, useLingui } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { limitRuleTypeOptions, limitTimeUnits } from "./agentsPageHelpers.ts";
import {
  LIMIT_CHECK_IN,
  MAX_TIME_VALUE_BY_UNIT,
  LIMIT_TIME_UNIT,
} from "../account/UsageLimitUtilities.ts";

import { AdminLimitsRuleRemoveButton } from "./AdminLimitsRuleRemoveButton.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { UsageLimitRule } from "../../shared/types";

interface AdminLimitRuleItemProps {
  rule: UsageLimitRule;
  updateRules: (updatedRule: Record<string, any>) => void;
  disabled: boolean;
  matchingLimitRuleTypeOptions: {
    limitBy: string;
    limitCheckIn: string;
    label: { id: string };
    defaultQuantity: number;
    defaultTimeValue: number;
  }[];
  setRules: (value: (previousRules: any[]) => any[]) => void;
}

export function AdminLimitRuleItem({
  rule,
  updateRules,
  disabled,
  matchingLimitRuleTypeOptions,
  setRules,
}: AdminLimitRuleItemProps) {
  const { _: translate, i18n } = useLingui();
  return (
    <div
      data-element-id="admin-limits-rule-item"
      data-element-key={rule.id}
      className="flex flex-wrap items-center gap-2"
      key={rule.id}
    >
      <div className="shrink-0 w-28">
        <StyledTextInput
          data-element-id="admin-limits-rule-quantity-input"
          type="number"
          aria-label={translate("Quantity")}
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
      <label className="min-w-0 grow w-36">
        <ScreenReaderText>
          <Trans id="Rule type" />
        </ScreenReaderText>
        <PrefixedSelect
          data-element-id="admin-limits-rule-type-select"
          value={rule.limitBy}
          onChange={(event) => {
            const createRuleForLimitType = ({
              rule,
              limitBy,
            }: {
              rule: UsageLimitRule;
              limitBy: string;
            }) => {
              const matchingLimitRuleTypeOption = limitRuleTypeOptions.find(
                (limitRuleTypeOption) => limitRuleTypeOption.limitBy === limitBy,
              );
              updateRules({
                ...rule,
                limitBy,
                limitCheckIn: matchingLimitRuleTypeOption!.limitCheckIn,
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
      </label>
      {rule.limitCheckIn === LIMIT_CHECK_IN.PERIOD ? (
        <>
          <span className="text-sm text-slate-600">
            <Trans id="every" />
          </span>
          <div className="shrink-0 w-20">
            <StyledTextInput
              data-element-id="admin-limits-rule-period-input"
              type="number"
              aria-label={translate("Period length")}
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
          </div>
          <label className="w-28 shrink-0">
            <ScreenReaderText>
              <Trans id="Period unit" />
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
                const formatTimeUnitLabel = ({
                  unit,
                  timeValue,
                }: {
                  unit: string;
                  timeValue: number;
                }) => {
                  const numericTimeValue = Number(timeValue);
                  if (unit === LIMIT_TIME_UNIT.HOUR) {
                    return translate("{count, plural, one {hour} other {hours}}", {
                      count: numericTimeValue,
                    });
                  }
                  if (unit === LIMIT_TIME_UNIT.DAY) {
                    return translate("{count, plural, one {day} other {days}}", {
                      count: numericTimeValue,
                    });
                  }
                  if (unit === LIMIT_TIME_UNIT.MONTH) {
                    return translate("{count, plural, one {month} other {months}}", {
                      count: numericTimeValue,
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
          </label>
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
        {...tooltip(translate("Delete"))}
      >
        <TrashIcon className="w-5 h-5" aria-hidden="true" />
        <ScreenReaderText>
          <Trans id="Delete" />
        </ScreenReaderText>
      </AdminLimitsRuleRemoveButton>
    </div>
  );
}
