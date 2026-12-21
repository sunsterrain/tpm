import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import {
  tE,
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
  let { i18n, _: m } = useLingui(),
    [group, setGroup] = React.useState(false),
    [g, f] = React.useState([]),
    [b, v] = React.useState(false),
    [j, y] = React.useState(false),
    [N, w] = React.useState(""),
    k = React.useCallback(async () => {
      try {
        v(true);
        w("");
        let e = await fetch("/api/hosted/limit-groups").then((e) => e.json());
        f(e);
      } catch (error) {
        w(tE);
      } finally {
        v(false);
      }
    }, []),
    O = React.useCallback(async () => {
      try {
        onLimitsFetching?.();
        y(true);
        w("");
        let uRLSearchParams = new URLSearchParams({
            entity: entity || "",
            entityID: entityID || "",
          }),
          s = (
            await fetch(
              `/api/hosted/entity-limits?${uRLSearchParams.toString()}`,
            ).then((e) => e.json())
          ).map(resetEmptyExcludeRule);
        setLimits(s);
        onLimitsFetched?.(s);
      } catch (error) {
        w(tE);
      } finally {
        y(false);
      }
    }, []),
    S = React.useCallback(
      (e) => {
        setLimits((t) => [
          ...t,
          {
            id: uuidv4(),
            limitGroupID: e || g.find(isNamedLimitGroup).id,
            appliedRule: "all",
            userTags: [],
          },
        ]);
      },
      [g],
    );
  React.useEffect(() => {
    k();
    isNewEntity || O();
  }, [k]);
  return (
    <ReactJsxRuntime.Fragment>
      <div>
        {N ? (
          <p className="mt-2 text-sm text-red-500"> {i18n._(N)}</p>
        ) : j ? (
          <div className="mt-2">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="space-y-4">
            {limits.length > 0 && (
              <div className="space-y-4">
                {limits.map((e, a) => (
                  <div
                    data-element-id="admin-limits-assigned-limit-item"
                    data-element-key={e.id}
                    className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-zinc-700 rounded-md p-4 shadow"
                    key={e.id}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-semibold mb-1">
                          <Trans
                            id="8j0gVU"
                            values={{
                              limitNumber: a + 1,
                            }}
                          />
                          :
                        </div>
                        <ConfirmationButton
                          data-element-id="admin-limits-assigned-limit-delete-button"
                          disabled={b || disabled}
                          onConfirmed={() => {
                            setLimits((t) => t.filter((t) => t.id !== e.id));
                          }}
                          className="text-red-500 font-semibold hover:underline"
                        >
                          <Trans id="t_YqKh" />
                        </ConfirmationButton>
                      </div>
                      <select
                        data-element-id="admin-limits-assigned-limit-ruleset-select"
                        disabled={b || disabled}
                        className="w-full border border-gray-300 rounded-md shadow-sm py-2 ps-3 pe-10 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                        value={e.limitGroupID}
                        onChange={(s) => {
                          let value = s.target.value;
                          if (value) {
                            if (value === ADD_NEW_LIMIT_GROUP_OPTION)
                              return void setGroup({
                                name: getNextRulesetName(g),
                                rules: [],
                                forLimitID: e.id,
                              });
                            setLimits((t) =>
                              t.map((t) =>
                                t.id !== e.id
                                  ? t
                                  : {
                                      ...t,
                                      limitGroupID: value,
                                    },
                              ),
                            );
                          }
                        }}
                      >
                        {buildLimitGroupOptions({
                          limitGroups: g,
                          limit: e,
                          i18n,
                        }).map((e) => (
                          <option value={e.value} key={e.value}>
                            {e.label}
                          </option>
                        ))}
                        <option value={ADD_NEW_LIMIT_GROUP_OPTION}>
                          {m({
                            id: "VuFyIA",
                          })}
                        </option>
                      </select>
                    </div>
                    <div className="font-semibold mb-1 mt-4">
                      <Trans id="LAoKgo" />
                    </div>
                    <select
                      data-element-id="admin-limits-assigned-limit-target-select"
                      disabled={b || disabled}
                      className="w-full border border-gray-300 rounded-md shadow-sm py-2 ps-3 pe-10 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                      value={e.appliedRule}
                      onChange={(s) => {
                        let value = s.target.value;
                        setLimits((t) =>
                          t.map((t) =>
                            t.id !== e.id
                              ? t
                              : {
                                  ...t,
                                  appliedRule: value,
                                  userTags: "all" === value ? [] : t.userTags,
                                },
                          ),
                        );
                      }}
                    >
                      <option value="all">
                        {m({
                          id: "UBpkWM",
                        })}
                      </option>
                      <option value="include">
                        {m({
                          id: "CgnWAt",
                        })}
                      </option>
                      <option value="exclude">
                        {m({
                          id: "sH3H9t",
                        })}
                      </option>
                    </select>
                    {"all" !== e.appliedRule && (
                      <ReactJsxRuntime.Fragment>
                        <div className="font-semibold mb-1 mt-4">
                          <Trans id="or5TTa" />
                        </div>
                        <div className="relative z-10">
                          <PromptTagsInput
                            data-element-id="admin-limits-assigned-limit-user-groups-input"
                            disabled={b || disabled}
                            tags={handleTagsOrgUserGroups({
                              tags: e.userTags,
                              orgUserGroups,
                            })}
                            setTags={(s) => {
                              setLimits((t) =>
                                t.map((t) =>
                                  t.id !== e.id
                                    ? t
                                    : {
                                        ...t,
                                        userTags: s,
                                      },
                                ),
                              );
                            }}
                            allowNew={false}
                            suggestions={orgUserGroups?.map((e) => ({
                              id: e.id,
                              name: e.title,
                            }))}
                            placeholder={m({
                              id: "k8Mebo",
                            })}
                          />
                        </div>
                        {!orgUserGroups?.length && (
                          <p className="text-red-500 text-sm mt-1">
                            <Trans id="tn6Mst" />
                          </p>
                        )}
                        {isRuleMissingUserTags(e) ? (
                          <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                            <Trans id="qX6B6e" />
                          </p>
                        ) : null}
                      </ReactJsxRuntime.Fragment>
                    )}
                  </div>
                ))}
              </div>
            )}
            <div>
              <button
                data-element-id="admin-limits-assigned-limit-add-button"
                disabled={b || disabled}
                onClick={() => {
                  g.some(isNamedLimitGroup)
                    ? S()
                    : setGroup({
                        name: getNextRulesetName(g),
                        rules: [],
                      });
                }}
                className="text-blue-500 font-semibold flex items-center justify-center gap-1 hover:underline"
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="qtYf-J" />
                </span>
              </button>
            </div>
          </div>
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
            onSaved={(e) => {
              k();
              setGroup(null);
              group.forLimitID
                ? setLimits((t) =>
                    t.map((t) =>
                      t.id !== group.forLimitID
                        ? t
                        : {
                            ...t,
                            limitGroupID: e.id,
                          },
                    ),
                  )
                : S(e.id);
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
