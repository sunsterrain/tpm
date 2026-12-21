import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { ProhibitedAndGridIcons } from "../../icons/ProhibitedAndGridIcons.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { SearchInput } from "../../ui/SearchInput.jsx";
import { ChatUtilitiesApi, LinguiReact, SearchInputApi, LinguiCore, HeadlessuiReact2, MoreVerticalIconApi, ListLayoutIconApi, LabeledCheckboxApi, ChevronDownIconApi, CheckIconApi, ProhibitedAndGridIconsApi, ConfirmationButtonApi, TrashIconApi, SidebarIconButtonSection1, CloseIconApi, HeadlessuiReact } from "../../Plugins.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginsListItemView } from "../PluginsListItemView.jsx";
export function renderPluginsManagerStoreTab({
  selectedUUID,
  preSelectedPlugin,
  isEditMode,
  showPluginsStore,
  ek,
  setSelectedUUID,
  Y,
  H,
  setIsBulkActionMode,
  isBulkActionMode,
  ef,
  G,
  B,
  allPlugins,
  setEnabledPluginsMap,
  ew,
  scheduleSync,
  z,
  W,
  ej,
  ee,
  el,
  enabledPluginsMap,
  ec,
  userPluginSettings,
  eu,
  es,
  ea,
  et
}) {
  return <div className={(0, ChatUtilitiesApi.joinClassNames)("w-full sm:max-w-[250px] sm:h-full flex flex-col", selectedUUID ? "hidden sm:flex" : "", preSelectedPlugin || isEditMode ? "hidden sm:hidden" : "")}>
          {[showPluginsStore ? <div className={"border-b border-slate-200 dark:border-slate-800 pb-2 flex flex-col gap-1"}>
                {[<div className={"dark:text-slate-400 text-sm text-slate-500 font-medium"}>
                    {<LinguiReact.O id={"mZhteu"} />}
                  </div>, ek.map(e => <button data-element-id={"plugins-manager-store-tab"} data-element-key={e.id} className={(0, ChatUtilitiesApi.joinClassNames)("font-semibold focus-visible:outline-slate-900 dark:focus-visible:outline-white text-sm text-slate-900 dark:text-white truncate w-full relative flex items-center gap-2 transition-all px-3 py-2.5 rounded-xl", selectedUUID === e.id ? "bg-slate-900/20 dark:bg-white/20" : "hover:bg-slate-900/10 dark:hover:bg-white/20")} onClick={() => setSelectedUUID(e.id)} aria-current={selectedUUID === e.id} role={"tab"} key={e.id}>
                      {[e.icon, <LinguiReact.O id={"J_hVSQ"} values={{
          0: e.title
        }} />]}
                    </button>)]}
              </div> : null, <div className={"my-2 flex flex-col gap-2 sm:flex-shrink-0"}>
              {[<p className={"dark:text-slate-400 text-sm text-slate-500 font-medium"}>
                  {<LinguiReact.O id={"eQkgKV"} />}
                </p>, <div className={"flex items-center gap-1"}>
                  {[<div className={"flex-1"}>
                      {<SearchInput data-element-id={"plugins-manager-search-input"} value={Y} onChange={e => H(e.target.value)} placeholder={LinguiCore.f._({
            id: "YIix5Y"
          })} type={"search"} />}
                    </div>, <HeadlessuiReact2.k as={"div"} className={"relative"}>
                      {[<HeadlessuiReact2.b data-element-id={"plugins-manager-options-menu-button"} className={"disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 transition-colors h-11 flex items-center justify-center aspect-square rounded-xl hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"}>
                          {<MoreVerticalIcon className={"w-5 h-5 shrink-0"} />}
                        </HeadlessuiReact2.b>, <HeadlessuiReact2.e data-element-id={"plugins-manager-options-menu"} className={"w-[160px] rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 focus:outline-none absolute end-0 z-20 mt-1 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color]"}>
                          {<HeadlessuiReact2.d>
                              {<button data-element-id={"plugins-manager-bulk-mode-menu-item"} className={"disabled:hover:bg-transparent disabled:text-neutral-400 dark:disabled:text-neutral-500 w-full rounded-lg text-slate-900 px-2 py-2 text-base flex items-center justify-start gap-2 hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"} onClick={() => setIsBulkActionMode(true)}>
                                  {[<ListLayoutIcon className={"w-4 h-4"} />, <LinguiReact.O id={"knMzjB"} />]}
                                </button>}
                            </HeadlessuiReact2.d>}
                        </HeadlessuiReact2.e>]}
                    </HeadlessuiReact2.k>]}
                </div>, isBulkActionMode ? <div className={"flex items-center justify-end gap-2"}>
                    {[<LabeledCheckbox data-element-id={"plugins-manager-select-all-checkbox"} checked={ef.length > 0 && G.size === ef.length} onChange={e => {
          e.target.checked ? B(new Set(ef.map(e => e.uuid))) : B(new Set());
        }} />, <HeadlessuiReact2.k as={"div"} className={"relative w-full grow"} key={"bulk-action-menu"}>
                        {[<HeadlessuiReact2.b data-element-id={"plugins-manager-bulk-actions-menu-button"} disabled={!G.size} className={"group focus-visible:outline-blue-600 w-full truncate rounded-xl bg-slate-100 text-slate-900 whitespace-nowrap py-2.5 p-2 gap-2 inline-flex justify-between items-center disabled:cursor-default disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 dark:bg-white/20 dark:text-white"}>
                            {[<span className={"flex items-center gap-2 px-2"}>
                                {[<LinguiReact.O id={"knMzjB"} />, <span className={"flex items-center justify-center px-1.5 min-w-5 group-disabled:text-neutral-200 h-5 bg-slate-900/20 dark:bg-white/20 dark:group-disabled:text-neutral-400 rounded-full text-sm"}>
                                    {<span>{G.size}</span>}
                                  </span>]}
                              </span>, <span className={"p-0.5"}>
                                {<ChevronDownIcon className={"w-5 h-5"} />}
                              </span>]}
                          </HeadlessuiReact2.b>, <HeadlessuiReact2.e data-element-id={"plugins-manager-bulk-actions-menu"} className={"dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] overflow-hidden custom-scrollbar mt-1 rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 absolute z-20 w-[220px] max-h-72 flex flex-col gap-1 focus:outline-none"}>
                            {[<HeadlessuiReact2.d>
                                {<button data-element-id={"plugins-manager-bulk-enable-menu-item"} className={"disabled:hover:bg-transparent disabled:text-neutral-400 dark:disabled:text-neutral-500 w-full rounded-lg text-slate-900 px-4 py-2 text-base flex items-center justify-start gap-2 hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"} onClick={() => {
                let e = allPlugins.filter(e => G.has(e.uuid));
                setEnabledPluginsMap(t => {
                  let s = {
                    ...t
                  };
                  return e.forEach(e => {
                    s[e.id] = {
                      enabled: true
                    };
                  }), s;
                }), ew(), scheduleSync();
              }}>
                                    {[<CheckIcon className={"w-4 h-4"} />, <LinguiReact.O id={"PaQ3df"} />]}
                                  </button>}
                              </HeadlessuiReact2.d>, <HeadlessuiReact2.d>
                                {<button data-element-id={"plugins-manager-bulk-disable-menu-item"} className={"disabled:hover:bg-transparent disabled:text-neutral-400 dark:disabled:text-neutral-500 w-full rounded-lg text-slate-900 px-4 py-2 text-base flex items-center justify-start gap-2 hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"} onClick={() => {
                let e = allPlugins.filter(e => G.has(e.uuid));
                setEnabledPluginsMap(t => {
                  let s = {
                    ...t
                  };
                  return e.forEach(e => {
                    s[e.id] = {
                      enabled: false
                    };
                  }), s;
                }), ew(), scheduleSync();
              }}>
                                    {[<ProhibitedAndGridIcons className={"w-4 h-4"} />, <LinguiReact.O id={"cO9-2L"} />]}
                                  </button>}
                              </HeadlessuiReact2.d>, z || W || !allPlugins.some(e => G.has(e.uuid) && !e.internalPlugin && "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType) ? null : <ConfirmationButton data-element-id={"plugins-manager-bulk-uninstall-menu-item"} as={"div"} onConfirmed={ej} className={"w-full"} confirmText={() => <span className={"w-full text-start px-4 py-2 rounded-lg bg-red-600 text-white flex items-center gap-2 cursor-pointer"}>
                                      {[<TrashIcon className={"w-4 h-4"} />, <LinguiReact.O id={"Aqw8Kb"} />]}
                                    </span>}>
                                  {<span className={"hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 w-full text-start px-4 py-2 rounded-lg flex items-center gap-2 text-red-600 dark:text-red-400 cursor-pointer transition-colors"}>
                                      {[<TrashIcon className={"w-4 h-4"} />, <LinguiReact.O id={"fo0VXg"} />]}
                                    </span>}
                                </ConfirmationButton>]}
                          </HeadlessuiReact2.e>]}
                      </HeadlessuiReact2.k>, <SidebarIconButtonSection1.f data-element-id={"plugins-manager-exit-bulk-mode-button"} onClick={ew} icon={CloseIcon} followSidebarTheme={false} />]}
                  </div> : null]}
            </div>, <div className={"sm:overflow-x-hidden custom-scrollbar sm:flex-1 sm:overflow-y-auto sm:min-h-0 flex flex-col gap-1"}>
              {[0 === allPlugins.length ? <div className={"text-sm text-slate-500 dark:text-slate-400 p-2 text-center"}>
                    {<LinguiReact.O id={"u2eIHw"} />}
                  </div> : 0 === ee.length && Y ? <div className={"text-sm text-slate-500 dark:text-slate-400 p-2 text-center"}>
                    {[<LinguiReact.O id={"1bv7rW"} />, ' "', Y, '"']}
                  </div> : null, el.length > 0 ? <HeadlessuiReact.l defaultOpen={true}>
                    {({
          open
        }) => <ReactJsxRuntime.Fragment>
                        {[<HeadlessuiReact.b data-element-id={"plugins-manager-plugins-section-button"} className={"flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"}>
                            {[<span>
                                {[<LinguiReact.O id={"ohUJJM"} />, " (", el.length, ")"]}
                              </span>, <ChevronDownIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3 h-3 transition-transform", open ? "rotate-180" : "")} />]}
                          </HeadlessuiReact.b>, <HeadlessuiReact.B className={"flex flex-col gap-1"}>
                            {el.map(e => <PluginsListItemView plugin={e} isEditMode={isEditMode} selectedUUID={selectedUUID} onSelect={setSelectedUUID} enabledPluginsMap={enabledPluginsMap} getMCPConnectionByPluginID={ec} userPluginSettings={userPluginSettings} isBulkActionMode={isBulkActionMode} isSelected={G.has(e.uuid)} onToggleSelection={eu} key={e.uuid} />)}
                          </HeadlessuiReact.B>]}
                      </ReactJsxRuntime.Fragment>}
                  </HeadlessuiReact.l> : null, es.length > 0 ? <HeadlessuiReact.l defaultOpen={true}>
                    {({
          open
        }) => <ReactJsxRuntime.Fragment>
                        {[<HeadlessuiReact.b data-element-id={"plugins-manager-mcp-section-button"} className={"flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"}>
                            {[<span>
                                {[<LinguiReact.O id={"nA8kxD"} />, " (", es.length, ")"]}
                              </span>, <ChevronDownIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3 h-3 transition-transform", open ? "rotate-180" : "")} />]}
                          </HeadlessuiReact.b>, <HeadlessuiReact.B className={"flex flex-col gap-1"}>
                            {es.map(e => <PluginsListItemView plugin={e} isEditMode={isEditMode} selectedUUID={selectedUUID} onSelect={setSelectedUUID} enabledPluginsMap={enabledPluginsMap} getMCPConnectionByPluginID={ec} userPluginSettings={userPluginSettings} isBulkActionMode={isBulkActionMode} isSelected={G.has(e.uuid)} onToggleSelection={eu} key={e.uuid} />)}
                          </HeadlessuiReact.B>]}
                      </ReactJsxRuntime.Fragment>}
                  </HeadlessuiReact.l> : null, ea.length > 0 ? <HeadlessuiReact.l defaultOpen={true}>
                    {({
          open
        }) => <ReactJsxRuntime.Fragment>
                        {[<HeadlessuiReact.b data-element-id={"plugins-manager-skills-section-button"} className={"flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"}>
                            {[<span>
                                {[<LinguiReact.O id={"PCSkw2"} />, " (", ea.length, ")"]}
                              </span>, <ChevronDownIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3 h-3 transition-transform", open ? "rotate-180" : "")} />]}
                          </HeadlessuiReact.b>, <HeadlessuiReact.B className={"flex flex-col gap-1"}>
                            {ea.map(e => <PluginsListItemView plugin={e} isEditMode={isEditMode} selectedUUID={selectedUUID} onSelect={setSelectedUUID} enabledPluginsMap={enabledPluginsMap} getMCPConnectionByPluginID={ec} userPluginSettings={userPluginSettings} isBulkActionMode={isBulkActionMode} isSelected={G.has(e.uuid)} onToggleSelection={eu} key={e.uuid} />)}
                          </HeadlessuiReact.B>]}
                      </ReactJsxRuntime.Fragment>}
                  </HeadlessuiReact.l> : null, et.length > 0 ? <HeadlessuiReact.l defaultOpen={true}>
                    {({
          open
        }) => <ReactJsxRuntime.Fragment>
                        {[<HeadlessuiReact.b data-element-id={"plugins-manager-model-tools-section-button"} className={"flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"}>
                            {[<span>
                                {[<LinguiReact.O id={"7vG7kF"} />, " (", et.length, ")"]}
                              </span>, <ChevronDownIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3 h-3 transition-transform", open ? "rotate-180" : "")} />]}
                          </HeadlessuiReact.b>, <HeadlessuiReact.B className={"flex flex-col gap-1"}>
                            {et.map(e => <PluginsListItemView plugin={e} isEditMode={isEditMode} selectedUUID={selectedUUID} onSelect={setSelectedUUID} enabledPluginsMap={enabledPluginsMap} getMCPConnectionByPluginID={ec} userPluginSettings={userPluginSettings} isBulkActionMode={isBulkActionMode} isSelected={G.has(e.uuid)} onToggleSelection={eu} key={e.uuid} />)}
                          </HeadlessuiReact.B>]}
                      </ReactJsxRuntime.Fragment>}
                  </HeadlessuiReact.l> : null]}
            </div>]}
        </div>;
}
