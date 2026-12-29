import type { UsageLimitRule } from "../../shared/types";
import { AdminLimitRuleItem } from "./AdminLimitRuleItem.tsx";

import { limitRuleTypeOptions, limitTimeUnits } from "./agentsPageHelpers.ts";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { createLimitRule } from "../account/UsageLimitUtilities.ts";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Button } from "../../shared/ui/Button.tsx";

function getFirstUnusedTimeUnit({ rules, limitBy }: { rules: UsageLimitRule[]; limitBy: string }) {
  const usedTimeUnits = rules
    .filter((rule) => rule.limitBy === limitBy)
    .map((rule) => rule.timeUnit);
  return (
    limitTimeUnits.find((limitTimeUnit) => !usedTimeUnits.includes(limitTimeUnit)) ||
    limitTimeUnits[0]
  );
}

interface AdminLimitRulesProps {
  rules: UsageLimitRule[];
  setRules: (
    value:
      | ((previousRules: any) => any)
      | ((previousRules: any) => any[])
      | ((previousRules: any[]) => any[]),
  ) => void;
  supportedLimitTypes: string[];
  disabled: boolean;
}

export function AdminLimitRules({
  rules,
  setRules,
  supportedLimitTypes,
  disabled,
}: AdminLimitRulesProps) {
  const { i18n, _ } = useLingui();
  const matchingLimitRuleTypeOptions = limitRuleTypeOptions.filter((limitRuleTypeOption) =>
    supportedLimitTypes.includes(limitRuleTypeOption.limitBy),
  );
  const filteredRules = rules.filter((rule) => supportedLimitTypes.includes(rule.limitBy));
  const unusedLimitType =
    matchingLimitRuleTypeOptions.find(
      (item) => !rules.some((rule) => rule.limitBy === item.limitBy),
    ) || matchingLimitRuleTypeOptions[0];
  const updateRules = (updatedRule: Record<string, any>) => {
    setRules((previousRules: any) =>
      previousRules.map((previousRule: any) =>
        previousRule.id === updatedRule.id ? updatedRule : previousRule,
      ),
    );
  };
  return (
    <Stack space="2">
      {filteredRules.map((rule) => (
        <AdminLimitRuleItem
          key={rule.id}
          rule={rule}
          updateRules={updateRules}
          disabled={disabled}
          matchingLimitRuleTypeOptions={matchingLimitRuleTypeOptions}
          setRules={setRules}
        />
      ))}
      <Button
        icon={<PlusIcon size="4" />}
        data-element-id="admin-limits-rule-add-button"
        type="button"
        disabled={disabled}
        onClick={() => {
          setRules((previousRules: any) => [
            ...previousRules,
            createLimitRule({
              limitBy: unusedLimitType.limitBy,
              limitCheckIn: unusedLimitType.limitCheckIn,
              timeUnit: getFirstUnusedTimeUnit({
                rules: previousRules,
                limitBy: unusedLimitType.limitBy,
              }),
              timeValue: unusedLimitType.defaultTimeValue,
              quantity: unusedLimitType.defaultQuantity,
            }),
          ]);
        }}
        layout="inlineRow"
        gap="1"
        padding="y2"
        variant="textLink"
      >
        <Trans id="O8tK4v" /* Add rule */ />
      </Button>
    </Stack>
  );
}
