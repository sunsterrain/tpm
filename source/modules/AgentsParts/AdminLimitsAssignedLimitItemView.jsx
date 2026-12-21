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
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Button } from "../components/ui/Button.jsx";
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
          <Text as="p" tone="error" scale="sm" className="mt-2">
            {" "}
            {i18n._(text)}
          </Text>
        ) : flag2 ? (
          <div className="mt-2">
            <LoadingSpinner />
          </div>
        ) : (
          <Stack space="4">
            {limits.length > 0 && (
              <Stack space="4">
                {limits.map((limit, index) => (
                  <div
                    data-element-id="admin-limits-assigned-limit-item"
                    data-element-key={limit.id}
                    className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-zinc-700 rounded-md p-4 shadow"
                    key={limit.id}
                  >
                    <div>
                      <Stack
                        layout="row"
                        align="center"
                        justify="between"
                        gap="2"
                        className="mb-2"
                      >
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
                      </Stack>
                      <Field
                        as="select"
                        data-element-id="admin-limits-assigned-limit-ruleset-select"
                        disabled={flag || disabled}
                        variant="raisedLight"
                        scale="selectLoose"
                        rounded="md"
                        layout="animated"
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
                      </Field>
                    </div>
                    <div className="font-semibold mb-1 mt-4">
                      <Trans id="LAoKgo" />
                    </div>
                    <Field
                      as="select"
                      data-element-id="admin-limits-assigned-limit-target-select"
                      disabled={flag || disabled}
                      variant="raisedLight"
                      scale="selectLoose"
                      rounded="md"
                      layout="animated"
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
                    </Field>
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
                            suggestions={orgUserGroups?.map((orgUserGroup) => ({
                              id: orgUserGroup.id,
                              name: orgUserGroup.title,
                            }))}
                            placeholder={_({
                              id: "k8Mebo",
                            })}
                          />
                        </div>
                        {!orgUserGroups?.length && (
                          <Text as="p" tone="error" scale="sm" className="mt-1">
                            <Trans id="tn6Mst" />
                          </Text>
                        )}
                        {isRuleMissingUserTags(limit) ? (
                          <Text
                            as="p"
                            tone="danger"
                            scale="sm"
                            className="mt-1"
                          >
                            <Trans id="qX6B6e" />
                          </Text>
                        ) : null}
                      </ReactJsxRuntime.Fragment>
                    )}
                  </div>
                ))}
              </Stack>
            )}
            <div>
              <Button
                data-element-id="admin-limits-assigned-limit-add-button"
                disabled={flag || disabled}
                onClick={() => {
                  items.some(isNamedLimitGroup)
                    ? callback3()
                    : setGroup({
                        name: getNextRulesetName(items),
                        rules: [],
                      });
                }}
                variant="link"
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="qtYf-J" />
                </span>
              </Button>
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
