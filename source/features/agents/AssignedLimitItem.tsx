import type { UserGroup } from "../../shared/types";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Trans, useLingui } from "@lingui/react";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { AssignmentSelect } from "./ui/AssignmentSelect.tsx";
import {
  ADD_NEW_LIMIT_GROUP_OPTION,
  nameUserGroupTags,
  isRuleMissingUserTags,
} from "./agentsPageHelpers.ts";
import { getNextRulesetName, buildLimitGroupOptions } from "../account/UsageLimitUtilities.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { PromptTagsInput } from "./PromptTagsInput.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";

function AssignedLimitsFrame(props: StackProps) {
  return (
    <Box
      line="grayStrong"
      padding="4"
      rounded="md"
      bordered
      fill="white"
      className="dark:bg-zinc-700 shadow"
      {...props}
    />
  );
}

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
  const { i18n, _ } = useLingui();
  return (
    <Stack space="4">
      {limits.map((limit, index) => (
        <AssignedLimitsFrame
          data-element-id="admin-limits-assigned-limit-item"
          data-element-key={limit.id}
          key={limit.id}
        >
          <div>
            <SplitRow gap="2" mb="2">
              <Stack weight="semibold" mb="1">
                <Trans
                  id="8j0gVU"
                  /* Limit #{limitNumber} */ values={{
                    limitNumber: index + 1,
                  }}
                />
                :
              </Stack>
              <ConfirmationButton
                data-element-id="admin-limits-assigned-limit-delete-button"
                disabled={isLoading || disabled}
                onConfirmed={() => {
                  setLimits((previousLimits) =>
                    previousLimits.filter((previousLimit) => previousLimit.id !== limit.id),
                  );
                }}
                weight="semibold"
                tone="error"
                underlineOnHover
              >
                <Trans id="t_YqKh" /* Remove */ />
              </ConfirmationButton>
            </SplitRow>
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
              <option value={ADD_NEW_LIMIT_GROUP_OPTION}>
                {_({
                  id: "VuFyIA" /* (Add new ruleset) */,
                })}
              </option>
            </AssignmentSelect>
          </div>
          <Stack weight="semibold" mb="1" mt="4">
            <Trans id="LAoKgo" /* Limit target: */ />
          </Stack>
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
            <option value="all">
              {_({
                id: "UBpkWM" /* All users */,
              })}
            </option>
            <option value="include">
              {_({
                id: "CgnWAt" /* Users in specific groups */,
              })}
            </option>
            <option value="exclude">
              {_({
                id: "sH3H9t" /* All users except users from specific groups */,
              })}
            </option>
          </AssignmentSelect>
          {limit.appliedRule !== "all" && (
            <>
              <Stack weight="semibold" mb="1" mt="4">
                <Trans id="or5TTa" /* User Groups: */ />
              </Stack>
              <Box position="relative" layer="10">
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
                  placeholder={_({
                    id: "k8Mebo" /* Please select tags... */,
                  })}
                />
              </Box>
              {!orgUserGroups?.length && (
                <ErrorMessage mt="1">
                  <Trans
                    id="tn6Mst" /* No groups found. Please go to Users List to set them up */
                  />
                </ErrorMessage>
              )}
              {isRuleMissingUserTags(limit) ? (
                <Paragraph scale="sm" tone="danger" mt="1">
                  <Trans id="qX6B6e" /* Select at least one user group. */ />
                </Paragraph>
              ) : null}
            </>
          )}
        </AssignedLimitsFrame>
      ))}
    </Stack>
  );
}
