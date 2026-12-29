import type { UserGroup } from "../../shared/types";

import { Trans, useLingui } from "@lingui/react";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { AssignmentSelect } from "./ui/AssignmentSelect.tsx";
import {
  ADD_NEW_LIMIT_GROUP_OPTION,
  nameUserGroupTags,
  isRuleMissingUserTags,
} from "./agentsPageHelpers.ts";
import { getNextRulesetName, buildLimitGroupOptions } from "../account/UsageLimitUtilities.ts";

import { PromptTagsInput } from "./PromptTagsInput.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";

interface AssignedLimitItemProps {
  limits: any[];
  isLoading: boolean;
  disabled: boolean;
  setLimits: (fetchedLimits: (previousLimits: any[]) => any[]) => void;
  setGroup: (next: any) => void;
  limitGroups: any[];
  orgUserGroups: UserGroup[];
}

export function AssignedLimitItem({
  limits,
  isLoading,
  disabled,
  setLimits,
  setGroup,
  limitGroups,
  orgUserGroups,
}: AssignedLimitItemProps) {
  const { i18n, _: translate } = useLingui();
  return (
    <div className="space-y-4">
      {limits.map((limit, index) => (
        <div
          className="border-gray-300 dark:border-gray-600 p-4 rounded-md border bg-white dark:bg-zinc-700 shadow"
          data-element-id="admin-limits-assigned-limit-item"
          data-element-key={limit.id}
          key={limit.id}
        >
          <div>
            <div className="flex justify-between items-center gap-2 mb-2">
              <div className="font-semibold mb-1">
                <Trans
                  id="Limit #{limitNumber}"
                  values={{
                    limitNumber: index + 1,
                  }}
                />
                :
              </div>
              <ConfirmationButton
                data-element-id="admin-limits-assigned-limit-delete-button"
                disabled={isLoading || disabled}
                onConfirmed={() => {
                  setLimits((previousLimits) =>
                    previousLimits.filter((previousLimit) => previousLimit.id !== limit.id),
                  );
                }}
                className="font-semibold text-red-500 hover:underline"
              >
                <Trans id="Remove" />
              </ConfirmationButton>
            </div>
            <AssignmentSelect
              data-element-id="admin-limits-assigned-limit-ruleset-select"
              disabled={isLoading || disabled}
              value={limit.limitGroupID}
              onChange={(event) => {
                const limitGroupID = event.target.value;
                if (limitGroupID) {
                  if (limitGroupID === ADD_NEW_LIMIT_GROUP_OPTION) {
                    setGroup({
                      name: getNextRulesetName(limitGroups),
                      rules: [],
                      forLimitID: limit.id,
                    });
                    return;
                  }
                  setLimits((previousLimits) =>
                    previousLimits.map((previousLimit) =>
                      previousLimit.id !== limit.id
                        ? previousLimit
                        : {
                            ...previousLimit,
                            limitGroupID,
                          },
                    ),
                  );
                }
              }}
            >
              {buildLimitGroupOptions({
                limitGroups,
                limit,
                i18n,
              }).map((limitGroupOption) => (
                <option value={limitGroupOption.value} key={limitGroupOption.value}>
                  {limitGroupOption.label}
                </option>
              ))}
              <option value={ADD_NEW_LIMIT_GROUP_OPTION}>{translate("(Add new ruleset)")}</option>
            </AssignmentSelect>
          </div>
          <div className="font-semibold mb-1 mt-4">
            <Trans id="Limit target:" />
          </div>
          <AssignmentSelect
            data-element-id="admin-limits-assigned-limit-target-select"
            disabled={isLoading || disabled}
            value={limit.appliedRule}
            onChange={(event) => {
              const appliedRule = event.target.value;
              setLimits((previousLimits) =>
                previousLimits.map((previousLimit) =>
                  previousLimit.id !== limit.id
                    ? previousLimit
                    : {
                        ...previousLimit,
                        appliedRule,
                        userTags: appliedRule === "all" ? [] : previousLimit.userTags,
                      },
                ),
              );
            }}
          >
            <option value="all">{translate("All users")}</option>
            <option value="include">{translate("Users in specific groups")}</option>
            <option value="exclude">
              {translate("All users except users from specific groups")}
            </option>
          </AssignmentSelect>
          {limit.appliedRule !== "all" && (
            <>
              <div className="font-semibold mb-1 mt-4">
                <Trans id="User Groups:" />
              </div>
              <div className="relative z-10">
                <PromptTagsInput
                  data-element-id="admin-limits-assigned-limit-user-groups-input"
                  disabled={isLoading || disabled}
                  tags={nameUserGroupTags({
                    tags: limit.userTags,
                    orgUserGroups,
                  })}
                  setTags={(userTags) => {
                    setLimits((previousLimits) =>
                      previousLimits.map((previousLimit) =>
                        previousLimit.id !== limit.id
                          ? previousLimit
                          : {
                              ...previousLimit,
                              userTags,
                            },
                      ),
                    );
                  }}
                  allowNew={false}
                  suggestions={orgUserGroups?.map((orgUserGroup) => ({
                    id: orgUserGroup.id,
                    name: orgUserGroup.title,
                  }))}
                  placeholder={translate("Please select tags...")}
                />
              </div>
              {!orgUserGroups?.length && (
                <ErrorMessage className="mt-1">
                  <Trans id="No groups found. Please go to Users List to set them up" />
                </ErrorMessage>
              )}
              {isRuleMissingUserTags(limit) ? (
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                  <Trans id="Select at least one user group." />
                </p>
              ) : null}
            </>
          )}
        </div>
      ))}
    </div>
  );
}
