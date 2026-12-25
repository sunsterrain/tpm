import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import {
  messageFWsBTs2,
  resetEmptyExcludeRule,
  ADD_NEW_LIMIT_GROUP_OPTION,
  handleTagsOrgUserGroups,
  isRuleMissingUserTags,
} from "../Agents.jsx";
import { AppDialog } from "../Dialog.jsx";
import { PlusIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import {
  isNamedLimitGroup,
  getNextRulesetName,
  buildLimitGroupOptions,
} from "../providers/UsageLimitUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";
import { AdminLimitsRulesetForm } from "./AdminLimitsRulesetForm.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Box } from "../components/ui/Box.jsx";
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
  const [text, setText] = useState("");
  const loadLimits = useCallback(async () => {
    try {
      setIsLoading(true);
      setText("");
      const response = await fetch("/api/hosted/limit-groups").then(
        (response) => response.json(),
      );
      setLimitGroups(response);
    } catch (error) {
      setText(messageFWsBTs2);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const handleLimitsFetching = useCallback(async () => {
    try {
      onLimitsFetching?.();
      setIsSaved(true);
      setText("");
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
      setText(messageFWsBTs2);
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
        {text ? (
          <ErrorMessage mt="2"> {i18n._(text)}</ErrorMessage>
        ) : isSaved ? (
          <Stack mt="2">
            <LoadingSpinner />
          </Stack>
        ) : (
          <Stack space="4">
            {limits.length > 0 && (
              <Stack space="4">
                {limits.map((limit, index) => (
                  <Box
                    data-element-id="admin-limits-assigned-limit-item"
                    data-element-key={limit.id}
                    line="grayStrong"
                    padding="4"
                    rounded="md"
                    bordered
                    fill="white"
                    className="dark:bg-zinc-700 shadow"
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
                      <SelectField
                        data-element-id="admin-limits-assigned-limit-ruleset-select"
                        disabled={isLoading || disabled}
                        variant="raisedLight"
                        scale="selectLoose"
                        rounded="md"
                        layout="animated"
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
                      </SelectField>
                    </div>
                    <Stack weight="semibold" mb="1" mt="4">
                      <Trans id="LAoKgo" /* Limit target: */ />
                    </Stack>
                    <SelectField
                      data-element-id="admin-limits-assigned-limit-target-select"
                      disabled={isLoading || disabled}
                      variant="raisedLight"
                      scale="selectLoose"
                      rounded="md"
                      layout="animated"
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
                    </SelectField>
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
                  </Box>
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
