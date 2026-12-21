import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { ImportIcon } from "../icons/ImportIcon.jsx";
import { LinguiReact, eH, ImportIconApi, ChecklistIconApi, ChatStorageSection13, JoinClassNamesApi, LeadingHiddenView, SearchExpandButtonView, PluginIconApi, ThemedButtonApi, PluginOAuthCredentialsFormSection1, PluginUserSettingsFormApi, PluginSettingTranslationsApi, LabeledCheckboxApi, CheckIconApi, PluginsView } from "../Plugins.jsx";
import * as React from "react";
import { SplitButtonMenuButtonView } from "./SplitButtonMenuButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function PluginsStoreSelectMultipleButtonView({
  onSelected,
  installedUUIDs,
  showClientServerBadge,
  onSelectSingleUUID,
  allPlugins,
  showInternalPlugins,
  onCreatePlugin,
  onImportPlugin,
  hideTitle = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false
}) {
  let {
      i18n,
      _: k
    } = (0, LinguiReact.z)(),
    [plugin, setPlugin] = (0, React.useState)(null),
    [_, O] = (0, React.useState)([]),
    [C, P] = (0, React.useState)(""),
    T = searchQuery ?? C,
    [A, E] = (0, React.useState)(false),
    L = e => {
      setPlugin(e), onDetailChange?.(!!e);
    },
    I = eH.filter(e => !installedUUIDs.includes(e.uuid)),
    U = (0, React.useMemo)(() => (A ? I : eH).filter(e => !!showInternalPlugins || !e.internalPlugin).filter(e => "" === T || (e.title || "").toLowerCase().includes(T.toLowerCase()) || (e.description || "").toLowerCase().includes(T.toLowerCase())), [T, A, I, showInternalPlugins]),
    D = onImportPlugin ? [{
      id: "import",
      label: <LinguiReact.O id={"mggkmp"} />,
      Icon: ImportIcon,
      onClick: onImportPlugin
    }] : [],
    M = <button data-element-id={"plugins-store-select-multiple-button"} type={"button"} onClick={() => E(true)} className={"h-10 aspect-square shrink-0 flex items-center justify-center rounded-xl text-slate-900 dark:text-white transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"} data-tooltip-id={"global"} data-tooltip-content={k({
      id: "xwI_lX"
    })} aria-label={k({
      id: "xwI_lX"
    })}>
        {<ChecklistIcon className={"w-5 h-5"} />}
      </button>,
    R = onCreatePlugin ? <SplitButtonMenuButtonView data-element-id={"plugins-store-create-plugin-button"} onClick={() => onCreatePlugin()} items={D} className={"sm:w-fit w-full max-w-sm whitespace-nowrap"}>
        {[<ChatStorageSection13.f className={"w-4 h-4 shrink-0"} />, <span>{<LinguiReact.O id={"75P1u8"} />}</span>]}
      </SplitButtonMenuButtonView> : null;
  return <div className={(0, JoinClassNames)("flex flex-col", embedded && !plugin ? "" : "h-full min-h-0")}>
      {[<LeadingHiddenView hidden={embedded} title={hideTitle || plugin ? null : <LinguiReact.O id={"ohUJJM"} />} leading={plugin ? null : headerLeading}>
          {plugin ? null : <ReactJsxRuntime.Fragment>
              {[<SearchExpandButtonView data-element-id={"plugins-store-search-input"} type={"search"} placeholder={k({
          id: "A1taO8"
        })} value={T} onChange={e => P(e.target.value)} containerClassName={(0, JoinClassNames)("flex-1 min-w-0 md:flex-initial", hideTitle ? "md:w-1/2" : "md:w-full")} />, M, R]}
            </ReactJsxRuntime.Fragment>}
        </LeadingHiddenView>, plugin ? <div className={"flex-1 min-h-0 flex flex-col"}>
            {[<div className={(0, JoinClassNames)("shrink-0 pb-4 flex items-center justify-between gap-2 flex-wrap", headerLeading ? "pt-4" : "")}>
                {[<div className={"flex items-center gap-2 text-base"}>
                    {[<button data-element-id={"plugins-store-back-button"} onClick={() => L(null)} className={"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:underline"}>
                        {<LinguiReact.O id={"ohUJJM"} />}
                      </button>, <span className={"text-slate-600 dark:text-slate-400"}>
                        {"/"}
                      </span>, <div className={"flex items-center justify-start gap-2"}>
                        {[<PluginIconApi.f plugin={plugin} size={"small"} />, <p className={"text-slate-900 font-semibold dark:text-white"}>
                            {plugin.title}
                          </p>]}
                      </div>]}
                  </div>, <ThemedButton data-element-id={"plugins-store-detail-install-button"} onClick={() => {
          onSelected([plugin.uuid], {
            openSettings: true
          }), O([]), L(null);
        }} type={"submit"} theme={"slate"}>
                    {[<ChatStorageSection13.f className={"w-4 h-4 shrink-0"} />, <LinguiReact.O id={"TKQ7K-"} />]}
                  </ThemedButton>]}
              </div>, <div className={"flex-1 min-h-0 overflow-y-auto custom-scrollbar grid grid-cols-1 sm:grid-cols-2 gap-4"}>
                {[<PluginOAuthCredentialsFormSection1.f plugin={plugin} />, <div>
                    {[<div className={"text-xl font-semibold"}>
                        {<LinguiReact.O id={"xWsR91"} />}
                      </div>, <PluginUserSettingsFormApi.f entries={{}} onSave={() => {}} userSettings={plugin.userSettings?.map(e => (0, PluginSettingTranslationsApi.f)({
            i18n,
            pluginID: plugin.id,
            setting: e
          }))} readOnly={true} showInput={false} />]}
                  </div>]}
              </div>]}
          </div> : <div className={"flex-1 overflow-y-auto min-h-0 custom-scrollbar flex flex-col gap-4"}>
            {[A ? <div className={"flex items-center gap-8"}>
                  {[<LabeledCheckbox data-element-id={"plugins-store-select-all-checkbox"} checked={_?.length === U.length} onChange={() => {
          _?.length === U.length ? O([]) : O(U.map(e => e.uuid));
        }} label={k({
          id: "wgNoIs"
        })} />, <div className={"flex items-center justify-center gap-2 whitespace-nowrap"}>
                      {[<ThemedButton data-element-id={"plugins-store-install-selected-button"} onClick={() => {
            onSelected(_), O([]), E(false);
          }} type={"submit"} disabled={0 === _.length} theme={"green"}>
                          {<span>
                              {[<LinguiReact.O id={"TKQ7K-"} />, " (", _.length, ")"]}
                            </span>}
                        </ThemedButton>, <ThemedButton data-element-id={"plugins-store-cancel-selection-button"} onClick={() => {
            O([]), E(false);
          }} type={"submit"} theme={"white"}>
                          {<span>{<LinguiReact.O id={"dEgA5A"} />}</span>}
                        </ThemedButton>]}
                    </div>]}
                </div> : null, <div className={"overflow-auto @container"}>
                {[T && 0 === U.length ? <div className={"text-center text-slate-500 dark:text-slate-400 py-10"}>
                      {[<LinguiReact.O id={"DRof3a"} />, '"', T, '"']}
                    </div> : null, <div data-element-id={"plugins-store-list"} className={"grid grid-cols-1 gap-4 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4"}>
                    {[U.map(l => <div data-element-id={"plugins-store-item"} data-element-key={l.uuid} className={"p-4 gap-2 flex items-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group cursor-pointer"} onClick={() => {
            if (allPlugins && installedUUIDs.includes(l.uuid)) {
              let e = allPlugins.find(e => e.sourceUUID === l.uuid || e.uuid === l.uuid);
              e?.isOrgPlugin ? onSelectSingleUUID(l.uuid) : onSelectSingleUUID(e.uuid);
            } else L(l);
          }} key={l.uuid}>
                          {[<div className={"flex items-center justify-between overflow-hidden gap-4"}>
                              {[<div className={"flex items-center justify-start gap-4 w-full"}>
                                  {[<div className={"flex-shrink-0"}>
                                      {<PluginIconApi.f plugin={l} size={"medium"} />}
                                    </div>, <div className={"w-full space-y-1"}>
                                      {[<div className={"flex items-center justify-start gap-1 flex-wrap"}>
                                          {[<p className={"text-sm font-semibold line-clamp-2"}>
                                              {l.title}
                                            </p>, <p className={"flex items-center justify-start gap-1"}>
                                              {"AUTH_TYPE_OAUTH" === l.authenticationType ? <span data-tooltip-id={"client-plugin-tooltip"} className={"text-xs px-1.5 py-0.5 bg-slate-900/20 rounded-md text-slate-900 dark:text-white dark:bg-white/20"}>
                                                  {"OAuth"}
                                                </span> : null}
                                            </p>]}
                                        </div>, <div className={"font-normal text-xs text-slate-500 dark:text-slate-400 line-clamp-2"}>
                                          {(l.overviewMarkdown || "").replace(/^#(#?) .*\n/, "").substring(0, 100)}
                                        </div>]}
                                    </div>]}
                                </div>, A ? <div data-element-id={"plugins-store-item-select-panel"} onClick={e => e.stopPropagation()}>
                                    {<LabeledCheckbox data-element-id={"plugins-store-item-checkbox"} checked={_.includes(l.uuid)} onChange={() => {
                  _.includes(l.uuid) ? O(e => e.filter(e => e !== l.uuid)) : O(e => [...e, l.uuid]);
                }} />}
                                  </div> : null]}
                            </div>, A ? null : <div>
                                {installedUUIDs.includes(l.uuid) ? <p className={"text-green-600 dark:text-green-400 flex items-center justify-center gap-2"}>
                                    {<CheckIcon className={"w-4 h-4"} />}
                                  </p> : <button data-element-id={"plugins-store-item-install-button"} onClick={t => {
                t.stopPropagation(), onSelected([l.uuid], {
                  openSettings: true
                }), O([]), L(null);
              }} className={"hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 border-slate-400 dark:border-slate-600 px-3 h-9 text-sm font-semibold flex items-center justify-center gap-2 border rounded-lg"}>
                                    {<LinguiReact.O id={"TKQ7K-"} />}
                                  </button>}
                              </div>]}
                        </div>), onAddNew && !A ? <PluginsView data-element-id={"plugins-store-add-card-button"} onClick={onAddNew} disabled={locked}>
                          {<LinguiReact.O id={"ajKGnB"} />}
                        </PluginsView> : null]}
                  </div>]}
              </div>]}
          </div>]}
    </div>;
}
