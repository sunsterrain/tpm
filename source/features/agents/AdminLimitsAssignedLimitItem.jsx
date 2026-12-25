import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import {
  resetEmptyExcludeRule,
  ADD_NEW_LIMIT_GROUP_OPTION,
  handleTagsOrgUserGroups,
  isRuleMissingUserTags,
} from "./agentsPageHelpers.js";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { PlusIcon } from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { PromptTagsInput } from "./PromptTagsInput.jsx";
import {
  isNamedLimitGroup,
  getNextRulesetName,
  buildLimitGroupOptions,
} from "../account/UsageLimitUtilities.js";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";
import { AdminLimitsRulesetForm } from "./AdminLimitsRulesetForm.jsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { AssignmentSelect } from "../../shared/ui/fields/AssignmentSelect.jsx";
import { AdminLimitsAssignedLimitItemFrame } from "./AdminLimitsAssignedLimitItemFrame.jsx";

export function AdminLimitsAssignedLimitItem({
  limits,
  setLimits,
  disabled,
  orgUserGroups,
  entity,
  entityID,
  isNewEntity,
  onLimitsFetching,
  onLimitsFetched,
}) {
  const { i18n, _ } = useLingui();
  const [group, setGroup] = useState(false);
  const [limitGroups, setLimitGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const loadLimits = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const response = await fetch("/api/hosted/limit-groups").then(
        (response) => response.json(),
      );
      setLimitGroups(response);
    } catch (error) {
      setErrorMessage(somethingWentWrongMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleLimitsFetching = useCallback(async () => {
    try {
      onLimitsFetching?.();
      setIsSaved(true);
      setErrorMessage("");
      const uRLSearchParams = new URLSearchParams({
        entity: entity || "",
        entityID: entityID || "",
      });
      const mapped = (
        await fetch(
          `/api/hosted/entity-limits?${uRLSearchParams.toString()}`,
        ).then((response) => response.json())
      ).map(resetEmptyExcludeRule);
      setLimits(mapped);
      onLimitsFetched?.(mapped);
    } catch (error) {
      setErrorMessage(somethingWentWrongMessage);
    } finally {
      setIsSaved(false);
    }
  }, []);
  const updateLimits = useCallback(
    (eventID) => {
      setLimits((previousLimits) => [
        ...previousLimits,
        {
          id: uuidv4(),
          limitGroupID: eventID || limitGroups.find(isNamedLimitGroup).id,
          appliedRule: "all",
          userTags: [],
        },
      ]);
    },
    [limitGroups],
  );
  useEffect(() => {
    loadLimits();
    if (!isNewEntity) {
      handleLimitsFetching();
    }
  }, [loadLimits]);
  return (
    <>
      <div>
        {errorMessage ? (
          <ErrorMessage mt="2"> {i18n._(errorMessage)}</ErrorMessage>
        ) : isSaved ? (
          <Stack mt="2">
            <LoadingSpinner />
          </Stack>
        ) : (
          <Stack space="4">
            {limits.length > 0 && (
              <Stack space="4">
                {limits.map((limit, index) => (
                  <AdminLimitsAssignedLimitItemFrame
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
                              previousLimits.filter(
                                (previousLimit) =>
                                  previousLimit.id !== limit.id,
                              ),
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
                          <option
                            value={limitGroupOption.value}
                            key={limitGroupOption.value}
                          >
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
                                  userTags:
                                    appliedRule === "all"
                                      ? []
                                      : previousLimit.userTags,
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
                            tags={handleTagsOrgUserGroups({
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
                            <Trans
                              id="qX6B6e" /* Select at least one user group. */
                            />
                          </Paragraph>
                        ) : null}
                      </>
                    )}
                  </AdminLimitsAssignedLimitItemFrame>
                ))}
              </Stack>
            )}
            <div>
              <LinkButton
                data-element-id="admin-limits-assigned-limit-add-button"
                disabled={isLoading || disabled}
                onClick={() => {
                  if (limitGroups.some(isNamedLimitGroup)) {
                    updateLimits();
                  } else {
                    setGroup({
                      name: getNextRulesetName(limitGroups),
                      rules: [],
                    });
                  }
                }}
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="qtYf-J" /* Add Limit */ />
                </span>
              </LinkButton>
            </div>
          </Stack>
        )}
      </div>
      <AppDialog
        data-element-id="admin-limits-assigned-limit-new-ruleset-dialog"
        open={!!group}
        setOpen={() => {
          setGroup(null);
        }}
        max={true}
        showCloseButton={false}
      >
        {group && (
          <AdminLimitsRulesetForm
            group={group}
            onSaved={(event) => {
              loadLimits();
              setGroup(null);
              if (group.forLimitID) {
                setLimits((previousLimits) =>
                  previousLimits.map((previousLimit) =>
                    previousLimit.id !== group.forLimitID
                      ? previousLimit
                      : {
                          ...previousLimit,
                          limitGroupID: event.id,
                        },
                  ),
                );
              } else {
                updateLimits(event.id);
              }
            }}
            onCancel={() => {
              setGroup(null);
            }}
            className="!border-none !shadow-none !p-0"
          />
        )}
      </AppDialog>
    </>
  );
}
