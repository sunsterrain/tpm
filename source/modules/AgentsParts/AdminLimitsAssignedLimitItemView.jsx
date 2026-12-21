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
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { AdminLimitsRulesetFormView } from "./AdminLimitsRulesetFormView.jsx";
import { Stack4 } from "../components/layout/Stack.jsx";
import { AdminLimitsAssignedLimitItem } from "../components/layout/AdminLimitsAssignedLimitItem.jsx";
import { AdminLimitsAssignedLimitRulesetSelect } from "../components/forms/AdminLimitsAssignedLimitRulesetSelect.jsx";
import { AdminLimitsAssignedLimitTargetSelect } from "../components/forms/AdminLimitsAssignedLimitTargetSelect.jsx";
import { AdminLimitsAssignedLimitAddButton } from "../components/buttons/AdminLimitsAssignedLimitAddButton.jsx";
export function AdminLimitsAssignedLimitItemView({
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
  let { i18n, _: _ } = useLingui(),
    [group, setGroup] = React.useState(false),
    [items, setItems] = React.useState([]),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [text, setText] = React.useState(""),
    callback = React.useCallback(async () => {
      try {
        setFlag(true);
        setText("");
        let items2 = await fetch("/api/hosted/limit-groups").then((result) =>
          result.json(),
        );
        setItems(items2);
      } catch (error) {
        setText(messageFWsBTs2);
      } finally {
        setFlag(false);
      }
    }, []),
    callback2 = React.useCallback(async () => {
      try {
        onLimitsFetching?.();
        setFlag2(true);
        setText("");
        let uRLSearchParams = new URLSearchParams({
            entity: entity || "",
            entityID: entityID || "",
          }),
          mapped = (
            await fetch(
              `/api/hosted/entity-limits?${uRLSearchParams.toString()}`,
            ).then((result) => result.json())
          ).map(resetEmptyExcludeRule);
        setLimits(mapped);
        onLimitsFetched?.(mapped);
      } catch (error) {
        setText(messageFWsBTs2);
      } finally {
        setFlag2(false);
      }
    }, []),
    callback3 = React.useCallback(
      (value) => {
        setLimits((previousLimits) => [
          ...previousLimits,
          {
            id: uuidv4(),
            limitGroupID: value || items.find(isNamedLimitGroup).id,
            appliedRule: "all",
            userTags: [],
          },
        ]);
      },
      [items],
    );
  React.useEffect(() => {
    callback();
    isNewEntity || callback2();
  }, [callback]);
  return (
    <ReactJsxRuntime.Fragment>
      <div>
        {text ? (
          <p className="mt-2 text-sm text-red-500"> {i18n._(text)}</p>
        ) : flag2 ? (
          <div className="mt-2">
            <LoadingSpinner />
          </div>
        ) : (
          <Stack4>
            {limits.length > 0 && (
              <Stack4>
                {limits.map((limit, index) => (
                  <AdminLimitsAssignedLimitItem
                    data-element-key={limit.id}
                    key={limit.id}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-semibold mb-1">
                          <Trans
                            id="8j0gVU"
                            values={{
                              limitNumber: index + 1,
                            }}
                          />
                          :
                        </div>
                        <ConfirmationButton
                          data-element-id="admin-limits-assigned-limit-delete-button"
                          disabled={flag || disabled}
                          onConfirmed={() => {
                            setLimits((previousLimits) =>
                              previousLimits.filter(
                                (previousLimit) =>
                                  previousLimit.id !== limit.id,
                              ),
                            );
                          }}
                          className="text-red-500 font-semibold hover:underline"
                        >
                          <Trans id="t_YqKh" />
                        </ConfirmationButton>
                      </div>
                      <AdminLimitsAssignedLimitRulesetSelect
                        disabled={flag || disabled}
                        value={limit.limitGroupID}
                        onChange={(event) => {
                          let value = event.target.value;
                          if (value) {
                            if (value === ADD_NEW_LIMIT_GROUP_OPTION)
                              return void setGroup({
                                name: getNextRulesetName(items),
                                rules: [],
                                forLimitID: limit.id,
                              });
                            setLimits((previousLimits) =>
                              previousLimits.map((previousLimit) =>
                                previousLimit.id !== limit.id
                                  ? previousLimit
                                  : {
                                      ...previousLimit,
                                      limitGroupID: value,
                                    },
                              ),
                            );
                          }
                        }}
                      >
                        {buildLimitGroupOptions({
                          limitGroups: items,
                          limit: limit,
                          i18n,
                        }).map((item) => (
                          <option value={item.value} key={item.value}>
                            {item.label}
                          </option>
                        ))}
                        <option value={ADD_NEW_LIMIT_GROUP_OPTION}>
                          {_({
                            id: "VuFyIA",
                          })}
                        </option>
                      </AdminLimitsAssignedLimitRulesetSelect>
                    </div>
                    <div className="font-semibold mb-1 mt-4">
                      <Trans id="LAoKgo" />
                    </div>
                    <AdminLimitsAssignedLimitTargetSelect
                      disabled={flag || disabled}
                      value={limit.appliedRule}
                      onChange={(event) => {
                        let value = event.target.value;
                        setLimits((previousLimits) =>
                          previousLimits.map((previousLimit) =>
                            previousLimit.id !== limit.id
                              ? previousLimit
                              : {
                                  ...previousLimit,
                                  appliedRule: value,
                                  userTags:
                                    "all" === value
                                      ? []
                                      : previousLimit.userTags,
                                },
                          ),
                        );
                      }}
                    >
                      <option value="all">
                        {_({
                          id: "UBpkWM",
                        })}
                      </option>
                      <option value="include">
                        {_({
                          id: "CgnWAt",
                        })}
                      </option>
                      <option value="exclude">
                        {_({
                          id: "sH3H9t",
                        })}
                      </option>
                    </AdminLimitsAssignedLimitTargetSelect>
                    {"all" !== limit.appliedRule && (
                      <ReactJsxRuntime.Fragment>
                        <div className="font-semibold mb-1 mt-4">
                          <Trans id="or5TTa" />
                        </div>
                        <div className="relative z-10">
                          <PromptTagsInput
                            data-element-id="admin-limits-assigned-limit-user-groups-input"
                            disabled={flag || disabled}
                            tags={handleTagsOrgUserGroups({
                              tags: limit.userTags,
                              orgUserGroups,
                            })}
                            setTags={(value) => {
                              setLimits((previousLimits) =>
                                previousLimits.map((previousLimit) =>
                                  previousLimit.id !== limit.id
                                    ? previousLimit
                                    : {
                                        ...previousLimit,
                                        userTags: value,
                                      },
                                ),
                              );
                            }}
                            allowNew={false}
                            suggestions={orgUserGroups?.map((value) => ({
                              id: value.id,
                              name: value.title,
                            }))}
                            placeholder={_({
                              id: "k8Mebo",
                            })}
                          />
                        </div>
                        {!orgUserGroups?.length && (
                          <p className="text-red-500 text-sm mt-1">
                            <Trans id="tn6Mst" />
                          </p>
                        )}
                        {isRuleMissingUserTags(limit) ? (
                          <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                            <Trans id="qX6B6e" />
                          </p>
                        ) : null}
                      </ReactJsxRuntime.Fragment>
                    )}
                  </AdminLimitsAssignedLimitItem>
                ))}
              </Stack4>
            )}
            <div>
              <AdminLimitsAssignedLimitAddButton
                disabled={flag || disabled}
                onClick={() => {
                  items.some(isNamedLimitGroup)
                    ? callback3()
                    : setGroup({
                        name: getNextRulesetName(items),
                        rules: [],
                      });
                }}
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="qtYf-J" />
                </span>
              </AdminLimitsAssignedLimitAddButton>
            </div>
          </Stack4>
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
          <AdminLimitsRulesetFormView
            group={group}
            onSaved={(event) => {
              callback();
              setGroup(null);
              group.forLimitID
                ? setLimits((previousLimits) =>
                    previousLimits.map((previousLimit) =>
                      previousLimit.id !== group.forLimitID
                        ? previousLimit
                        : {
                            ...previousLimit,
                            limitGroupID: event.id,
                          },
                    ),
                  )
                : callback3(event.id);
            }}
            onCancel={() => {
              setGroup(null);
            }}
            className="!border-none !shadow-none !p-0"
          />
        )}
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
