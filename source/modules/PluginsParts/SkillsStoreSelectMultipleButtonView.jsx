import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import {
  skillCatalog,
  LeadingHiddenView,
  SearchExpandButtonView,
  PluginsView,
} from "../Plugins.jsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SkillsStoreItemView } from "./SkillsStoreItemView.jsx";
export function SkillsStoreSelectMultipleButtonView({
  onSelected,
  installedUUIDs,
  onSelectSingleUUID,
  allPlugins,
  onAddSkill,
  onLoginCloudSync,
  hideTitle = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false,
}) {
  let v,
    w,
    { _: k } = useLingui(),
    [plugin, setPlugin] = React.useState(null),
    [_, O] = React.useState([]),
    [C, S] = React.useState(""),
    P = searchQuery ?? C,
    [multiSelectMode, setMultiSelectMode] = React.useState(false),
    [E, L] = React.useState(() => new Set()),
    I = React.useRef(true);
  React.useEffect(() => {
    I.current = true;
    return () => {
      I.current = false;
    };
  }, []);
  let U = async (t, s) => {
      if (!t || 0 === t.length) return false;
      L((e) => {
        let s = new Set(e);
        t.forEach((e) => s.add(e));
        return s;
      });
      try {
        await onSelected(t, {
          ...s,
          onSignInRequired: onLoginCloudSync,
          throwOnError: true,
        });
        return true;
      } catch {
        return false;
      } finally {
        I.current &&
          L((e) => {
            let s = new Set(e);
            t.forEach((e) => s.delete(e));
            return s;
          });
      }
    },
    D = E.size > 0,
    M = skillCatalog.filter((e) => !installedUUIDs.includes(e.uuid)),
    R = React.useMemo(() => {
      let e = multiSelectMode ? M : skillCatalog;
      if ("" === P) return e;
      let t = P.toLowerCase();
      return e.filter(
        (e) =>
          (e.title || "").toLowerCase().includes(t) ||
          (e.skill?.description || "").toLowerCase().includes(t),
      );
    }, [P, multiSelectMode, M]),
    F = (
      <button
        data-element-id="skills-store-select-multiple-button"
        type="button"
        onClick={() => setMultiSelectMode(true)}
        className="h-10 aspect-square shrink-0 flex items-center justify-center rounded-xl text-slate-900 dark:text-white transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
        data-tooltip-id="global"
        data-tooltip-content={k({
          id: "xwI_lX",
        })}
        aria-label={k({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </button>
    ),
    z = onAddSkill ? (
      <ThemedButton
        data-element-id="skills-store-add-button"
        onClick={() => onAddSkill()}
        className="sm:w-fit w-full max-w-sm whitespace-nowrap"
      >
        <PlusIcon className="w-4 h-4 shrink-0" />
        <span>
          <Trans id="GBQjiV" />
        </span>
      </ThemedButton>
    ) : null;
  return (
    <div
      className={JoinClassNames(
        "flex flex-col",
        embedded && !plugin ? "" : "h-full min-h-0",
      )}
    >
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="PCSkw2" />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <ReactJsxRuntime.Fragment>
            <SearchExpandButtonView
              data-element-id="skills-store-search-input"
              type="search"
              placeholder={k({
                id: "A1taO8",
              })}
              value={P}
              onChange={(e) => S(e.target.value)}
              containerClassName={JoinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {F}
            {z}
          </ReactJsxRuntime.Fragment>
        )}
      </LeadingHiddenView>
      {plugin ? (
        <div className="flex-1 min-h-0 flex flex-col">
          <div
            className={JoinClassNames(
              "shrink-0 pb-4 flex items-center justify-between gap-2 flex-wrap",
              headerLeading ? "pt-4" : "",
            )}
          >
            <div className="flex items-center gap-2 text-base">
              <button
                data-element-id="skills-store-detail-breadcrumb-button"
                onClick={() => {
                  setPlugin(null);
                  onDetailChange?.(false);
                }}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:underline"
              >
                <Trans id="PCSkw2" />
              </button>
              <span className="text-slate-600 dark:text-slate-400">/</span>
              <div className="flex items-center justify-start gap-2">
                <PluginIcon plugin={plugin} size="small" />
                <p className="text-slate-900 font-semibold dark:text-white">
                  {plugin.title}
                </p>
              </div>
            </div>
            <ThemedButton
              data-element-id="skills-store-detail-install-button"
              onClick={async () => {
                await U([plugin.uuid], {
                  openSettings: true,
                });
              }}
              type="button"
              theme="slate"
              disabled={((v = plugin.uuid), E.has(v))}
            >
              {((w = plugin.uuid), E.has(w)) ? (
                <LoadingSpinner className="w-4 h-4 shrink-0" />
              ) : (
                <PlusIcon className="w-4 h-4 shrink-0" />
              )}
              <Trans id="TKQ7K-" />
            </ThemedButton>
          </div>
          <SkillResourcesTree plugin={plugin} />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar flex flex-col gap-4">
          {multiSelectMode ? (
            <div className="flex items-center gap-8">
              <LabeledCheckbox
                data-element-id="skills-store-select-all-checkbox"
                checked={_.length === R.length}
                onChange={() => {
                  _.length === R.length ? O([]) : O(R.map((e) => e.uuid));
                }}
                label={k({
                  id: "wgNoIs",
                })}
                disabled={D}
              />
              <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                <ThemedButton
                  data-element-id="skills-store-install-selected-button"
                  onClick={async () => {
                    if ((await U(_)) && I.current) {
                      O([]);
                      setMultiSelectMode(false);
                    }
                  }}
                  type="button"
                  disabled={0 === _.length || D}
                  theme="green"
                >
                  {D ? <LoadingSpinner className="text-white" /> : null}
                  <span>
                    {D ? null : (
                      <ReactJsxRuntime.Fragment>
                        <Trans id="TKQ7K-" />
                        {" ("}
                        {_.length})
                      </ReactJsxRuntime.Fragment>
                    )}
                  </span>
                </ThemedButton>
                <ThemedButton
                  data-element-id="skills-store-cancel-select-button"
                  onClick={() => {
                    O([]);
                    setMultiSelectMode(false);
                  }}
                  type="button"
                  theme="white"
                  disabled={D}
                >
                  <span>
                    <Trans id="dEgA5A" />
                  </span>
                </ThemedButton>
              </div>
            </div>
          ) : null}
          <div className="overflow-auto @container">
            {P && 0 === R.length ? (
              <div className="text-center text-slate-500 dark:text-slate-400 py-10">
                <Trans id="RLsYrv" />"{P}"
              </div>
            ) : null}
            <div className="grid grid-cols-1 gap-4 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4">
              {R.map((e) => {
                let s;
                return (
                  <SkillsStoreItemView
                    plugin={e}
                    installed={installedUUIDs.includes(e.uuid)}
                    installing={((s = e.uuid), E.has(s))}
                    multiSelectMode={multiSelectMode}
                    checked={_.includes(e.uuid)}
                    onCardClick={() => {
                      let t;
                      if (
                        (t = allPlugins?.find(
                          (t) => t.sourceUUID === e.uuid || t.uuid === e.uuid,
                        ))
                      )
                        onSelectSingleUUID(t.uuid);
                      else {
                        setPlugin(e);
                        onDetailChange?.(true);
                      }
                    }}
                    onCheckboxChange={() => {
                      var t;
                      t = e.uuid;
                      return void O((e) =>
                        e.includes(t) ? e.filter((e) => e !== t) : [...e, t],
                      );
                    }}
                    onInstallClick={() =>
                      U([e.uuid], {
                        openSettings: true,
                      })
                    }
                    key={e.uuid}
                  />
                );
              })}
              {onAddNew && !multiSelectMode ? (
                <PluginsView
                  data-element-id="skills-store-add-card-button"
                  onClick={onAddNew}
                  disabled={locked || D}
                >
                  <Trans id="C_t3EV" />
                </PluginsView>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
