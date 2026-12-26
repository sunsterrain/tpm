import { AdminLimitRuleItem } from "./AdminLimitRuleItem.jsx";

import { limitRuleTypeOptions, limitTimeUnits } from "./agentsPageHelpers.js";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";
import { LINK_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { createLimitRule } from "../account/UsageLimitUtilities.js";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Button } from "../../shared/ui/Button.jsx";

function getFirstUnusedTimeUnit({ rules, limitBy }) {
  const usedTimeUnits = rules
    .filter((rule) => rule.limitBy === limitBy)
    .map((rule) => rule.timeUnit);
  return (
    limitTimeUnits.find((limitTimeUnit) => !usedTimeUnits.includes(limitTimeUnit)) ||
    limitTimeUnits[0]
  );
}

export function AdminLimitRules({ rules, setRules, supportedLimitTypes, disabled }) {
  const { i18n, _ } = useLingui();
  const matchingLimitRuleTypeOptions = limitRuleTypeOptions.filter((limitRuleTypeOption) =>
    supportedLimitTypes.includes(limitRuleTypeOption.limitBy),
  );
  const filteredRules = rules.filter((rule) => supportedLimitTypes.includes(rule.limitBy));
  const unusedLimitType =
    matchingLimitRuleTypeOptions.find(
      (item) => !rules.some((rule) => rule.limitBy === item.limitBy),
    ) || matchingLimitRuleTypeOptions[0];
  const updateRules = (updatedRule) => {
    setRules((previousRules) =>
      previousRules.map((previousRule) =>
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
        icon={<PlusIcon className="w-4 h-4" />}
        data-element-id="admin-limits-rule-add-button"
        type="button"
        disabled={disabled}
        onClick={() => {
          setRules((previousRules) => [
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
        className={joinClassNames(LINK_BUTTON_CLASS)}
      >
        <Trans id="O8tK4v" /* Add rule */ />
      </Button>
    </Stack>
  );
}
