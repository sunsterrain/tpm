import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { SortableItem } from "../ui/SortableItem.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LinguiReact, ChatUtilitiesApi, ReactHotToast, eE, ThemedButtonApi, WidthHeightView3, ConfirmationButtonApi, SearchInputApi, HeadlessuiReact, MoreVerticalIconApi, ListLayoutIconApi, LabeledCheckboxApi, ChevronDownIconApi, TrashIconApi, SidebarIconButtonSection1, CloseIconApi, Dragging2, DndKitSortable, SortableItemApi, LazyRenderContainerApi, ModelAndProviderIconsApi, CheckIconApi, ModelCapabilityIndicatorsApi, ShowCustomParamsIndicatorShowLimitsIndicatorView, Dragging, ConfigurableToggleSwitchApi } from "../Models.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ModelList({
  allModels,
  onToggleModelInstalled,
  onUpdateInstalledModelsOrder,
  className,
  itemClassName,
  defaultModel,
  selectedModelID,
  onModelSelected,
  modelListClassName,
  onDeleteModels,
  updateModelSettingLoading,
  showMoreActionButtons = true,
  showToggleInstalled = true,
  modelsWithCustomParams = [],
  modelsWithLimits = [],
  showModelSettingIndicators = true
}) {
  let {
      i18n,
      _: N
    } = (0, LinguiReact.z)(),
    [S, A] = (0, React.useState)(false),
    [M, O] = (0, React.useState)(""),
    [I, T] = (0, React.useState)(false),
    [D, P] = (0, React.useState)(new Set()),
    [E, L] = (0, React.useState)(false),
    [U, K] = (0, React.useState)(null),
    [_, R] = (0, React.useState)(false),
    z = (0, React.useMemo)(() => allModels.map(e => e.id), [S]),
    B = allModels.filter(e => !e.source && !e.system),
    W = (0, React.useMemo)(() => {
      if (I) return (0, ChatUtilitiesApi.Qg)(B, M);
      if (S) {
        let t = allModels.filter(e => e.installed);
        return U && t.sort((e, t) => U.indexOf(e.id) - U.indexOf(t.id)), t;
      }
      return (0, ChatUtilitiesApi.Qg)([...allModels].sort((e, t) => z.indexOf(e.id) - z.indexOf(t.id)), M);
    }, [allModels, M, I, B, S, U, z]);
  (0, React.useEffect)(() => {
    let e;
    if (E) return e = setTimeout(() => {
      L(false);
    }, 2e3), () => {
      clearTimeout(e);
    };
  }, [E]);
  let size = D.size,
    H = async () => {
      R(true);
      try {
        await onDeleteModels([...D]), P(new Set()), T(false), O("");
      } catch (error) {
        ReactHotToast.U.error(i18n._(eE)), console.error("Error while deleting models", error);
      } finally {
        R(false);
      }
    },
    V = !S,
    J = (0, React.useMemo)(() => Array.isArray(defaultModel) ? defaultModel : [defaultModel], [defaultModel]);
  return <div className={"w-full flex flex-col h-full max-h-full gap-4"}>
      {[S ? <div className={" flex items-stretch justify-end gap-2"}>
            {[<ThemedButton data-element-id={"models-list-sort-by-name-button"} onClick={() => {
        K(allModels.filter(e => e.installed).sort((e, t) => (e.title || "").localeCompare(t.title || "", void 0, {
          numeric: true,
          sensitivity: "base"
        })).map(e => e.id));
      }} theme={"light-slate"} className={"me-auto"}>
                {[<WidthHeightView3 className={"w-5 h-5 shrink-0"} />, <span className={"whitespace-nowrap"}>
                    {<LinguiReact.O id={"1_ytlt"} />}
                  </span>]}
              </ThemedButton>, <ConfirmationButton data-element-id={"models-list-sort-reset-button"} onConfirmed={() => {
        K(null), A(false);
      }} className={"antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"} confirmText={() => <span data-tooltip-id={"global"} data-tooltip-content={N({
        id: "GdhD7H"
      })}>
                    {<LinguiReact.O id={"Aqw8Kb"} />}
                  </span>}>
                {<LinguiReact.O id={"dEgA5A"} />}
              </ConfirmationButton>, <ThemedButton data-element-id={"models-list-sort-save-button"} onClick={async () => {
        U && (await onUpdateInstalledModelsOrder(U)), K(null), A(false);
      }} theme={"slate"} size={"size10"}>
                {<LinguiReact.O id={"DPfwMq"} />}
              </ThemedButton>]}
          </div> : <div className={"flex flex-col gap-4"}>
            {[<div className={"flex items-center justify-center gap-1"}>
                {[<SearchInput data-element-id={"models-list-search-input"} type={"search"} placeholder={N({
          id: "YIix5Y"
        })} containerClassName={"w-full"} value={M} autoComplete={"off"} onChange={e => O(e.target.value)} disabled={updateModelSettingLoading} />, M || !showMoreActionButtons ? null : <HeadlessuiReact.k data-element-id={"models-list-more-actions-menu"} as={"div"} className={"relative -ms-px block"}>
                      {({
            open
          }) => <ReactJsxRuntime.Fragment>
                          {[<HeadlessuiReact.b data-element-id={"models-list-more-actions-menu-button"} className={(0, ChatUtilitiesApi.joinClassNames)(open ? "bg-slate-900/20 dark:bg-white/20" : "", "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 transition-colors h-11 flex items-center justify-center aspect-square rounded-xl hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25")} disabled={updateModelSettingLoading}>
                              {[<span className={"sr-only"}>
                                  {<LinguiReact.O id={"aR3Jrq"} />}
                                </span>, <MoreVerticalIcon className={"w-5 h-5 shrink-0"} />]}
                            </HeadlessuiReact.b>, <HeadlessuiReact.e data-element-id={"models-list-more-actions-menu-items"} modal={false} className={"rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 focus:outline-none absolute end-0 z-20 mt-1 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color]"}>
                              {[<HeadlessuiReact.d>
                                  {<button data-element-id={"models-list-reorder-menu-item"} onClick={() => {
                  A(true), O("");
                }} className={"disabled:hover:bg-transparent disabled:text-neutral-400 dark:disabled:text-neutral-500 w-full rounded-lg text-slate-900 px-4 py-2 text-base flex items-center justify-start gap-2 hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"}>
                                      {[<WidthHeightView3 className={"w-5 h-5"} />, <span className={"whitespace-nowrap"}>
                                          {<LinguiReact.O id={"toJdZA"} />}
                                        </span>]}
                                    </button>}
                                </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                  {<button data-element-id={"models-list-bulk-select-menu-item"} onClick={() => {
                  T(true), P(new Set());
                }} className={"disabled:hover:bg-transparent disabled:text-neutral-400 dark:disabled:text-neutral-500 w-full rounded-lg text-slate-900 px-4 py-2 text-base flex items-center justify-start gap-2 hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"} disabled={!B.length}>
                                      {[<ListLayoutIcon className={"w-5 h-5"} />, <span className={"whitespace-nowrap"}>
                                          {<LinguiReact.O id={"knMzjB"} />}
                                        </span>]}
                                    </button>}
                                </HeadlessuiReact.d>]}
                            </HeadlessuiReact.e>]}
                        </ReactJsxRuntime.Fragment>}
                    </HeadlessuiReact.k>]}
              </div>, I ? <div className={"flex items-center justify-end gap-2"}>
                  {[<LabeledCheckbox data-element-id={"models-list-select-all-checkbox"} checked={size === W.length} onChange={e => {
          e.target.checked ? P(new Set(W.map(e => e.id))) : P(new Set());
        }} disabled={_} />, <HeadlessuiReact.k data-element-id={"models-list-bulk-action-menu"} as={"div"} className={"relative w-full min-w-0 grow"} key={"bulk-action-menu"}>
                      {[<HeadlessuiReact.b data-element-id={"models-list-bulk-action-menu-button"} disabled={!size || _} className={"group focus-visible:outline-blue-600 w-full truncate rounded-xl bg-slate-100 text-slate-900 whitespace-nowrap py-2.5 p-2 gap-2 inline-flex justify-between items-center disabled:cursor-default disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 dark:bg-white/20 dark:text-white"}>
                          {[<span className={"flex items-center gap-2 px-2 min-w-0"}>
                              {[<span className={"truncate"}>
                                  {<LinguiReact.O id={"knMzjB"} />}
                                </span>, <span className={"flex items-center justify-center px-1.5 min-w-5 shrink-0 group-disabled:text-neutral-200 h-5 bg-slate-900/20 dark:bg-white/20 dark:group-disabled:text-neutral-400 rounded-full text-sm"}>
                                  {<span>{size}</span>}
                                </span>]}
                            </span>, <span className={"p-0.5"}>
                              {<ChevronDownIcon className={"w-5 h-5"} />}
                            </span>]}
                        </HeadlessuiReact.b>, <HeadlessuiReact.e data-element-id={"models-list-bulk-action-menu-items"} className={"dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] overflow-hidden custom-scrollbar mt-1 rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 absolute z-20 w-[220px] max-h-72 flex flex-col gap-2 focus:outline-none"}>
                          {<HeadlessuiReact.d>
                              {({
                focus
              }) => <button data-element-id={"models-list-bulk-delete-menu-item"} onClickCapture={e => {
                E ? H() : (e.stopPropagation(), L(true));
              }} className={(0, ChatUtilitiesApi.joinClassNames)("disabled:opacity-50 transition-colors p-2 hover:bg-red-600 text-red-600 active:bg-red-600/25 rounded-lg flex items-center gap-2", focus ? "bg-red-600 text-white" : "text-red-500", E && "!bg-red-500 text-white")} disabled={_}>
                                  {[<span className={"ps-0.5"}>
                                      {<TrashIcon className={"w-4 h-4"} aria-hidden={"true"} />}
                                    </span>, <span>
                                      {E ? <LinguiReact.O id={"Aqw8Kb"} /> : <LinguiReact.O id={"cnGeoo"} />}
                                    </span>]}
                                </button>}
                            </HeadlessuiReact.d>}
                        </HeadlessuiReact.e>]}
                    </HeadlessuiReact.k>, <SidebarIconButtonSection1.f data-element-id={"models-list-bulk-action-close-button"} onClick={() => {
          T(false), P(new Set());
        }} icon={CloseIcon} followSidebarTheme={false} disabled={_} />]}
                </div> : null]}
          </div>, M && 0 === W.length ? <div className={"text-sm my-4 antialiased text-center text-slate-600 dark:text-slate-400"}>
            {[<LinguiReact.O id={"N89cp7"} />, ' "', M, '"']}
          </div> : null, W.length > 0 ? <p className={"text-slate-600 dark:text-slate-400 text-xs antialiased -mb-1"}>
            {[<LinguiReact.O id={"g7jwTg"} />, " ", W.length, " ", <LinguiReact.O id={"BwJKBw"} />, " ", allModels.length, " ", <LinguiReact.O id={"1SZ1vp"} />]}
          </p> : null, <Dragging2.f onDragEnd={({
      active,
      over
    }) => {
      let s = W.map(e => e.id),
        a = s.findIndex(t => t === active.id),
        l = s.findIndex(e => e === over.id);
      K((0, DndKitSortable.e)(s, a, l));
    }}>
          {<DndKitSortable.V items={W} strategy={DndKitSortable.W}>
              {<div className={(0, ChatUtilitiesApi.joinClassNames)("flex-grow min-h-0 overflow-y-auto custom-scrollbar", className, S ? "space-y-2" : "")}>
                  {<div data-element-id={"models-list-list"} className={(0, ChatUtilitiesApi.joinClassNames)(S ? "gap-2" : " gap-1", "w-full flex flex-col", modelListClassName)}>
                      {W.map(e => {
              let l = modelsWithCustomParams.includes(e.id),
                i = modelsWithLimits.includes(e.id),
                d = Date.now() - new Date(e.releaseDate).getTime() <= 6048e5;
              return <SortableItem id={e.id} customHandlePosition={true} key={e.id}>
                            {({
                  listeners,
                  attributes
                }) => <div {...S ? {
                  ...listeners,
                  ...attributes
                } : {}}>
                                {<LazyRenderContainer minHeight={56}>
                                    {<div data-element-id={"models-list-model-item"} data-element-key={e.id} className={(0, ChatUtilitiesApi.joinClassNames)("relative flex items-center gap-4 transition-all px-2 py-1 rounded-xl", itemClassName, I ? D.has(e.id) ? "bg-slate-900/20 dark:bg-white/20" : "hover:bg-gray-100 text-gray-900 dark:text-white dark:hover:bg-zinc-900" : S ? "shadow-sm border border-slate-200 dark:border-slate-700 cursor-grab" : selectedModelID === e.id ? "bg-slate-900/20 dark:bg-white/20" : " hover:bg-slate-900/10 dark:hover:bg-white/20")}>
                                        {[I ? <LabeledCheckbox data-element-id={"models-list-model-checkbox"} id={`checkbox-${e.id}`} type={"checkbox"} checked={D.has(e.id)} containerClassName={"relative z-10"} onChange={() => {
                        P(t => {
                          let s = new Set(t);
                          return t.has(e.id) ? s.delete(e.id) : s.add(e.id), s;
                        });
                      }} /> : null, <div data-element-id={"models-list-model-select-button"} role={"button"} onClick={() => {
                        V && !I && onModelSelected(e);
                      }} className={"antialiased py-2 -my-1 relative z-10 min-w-0 w-full"}>
                                            {<div className={"flex items-center gap-2"}>
                                                {[<ModelAndProviderIconsApi.f model={e.id} defaultURL={e.iconUrl} size={"rounded-small"} />, <div className={(0, ChatUtilitiesApi.joinClassNames)("flex-1 min-w-0 gap-1 flex flex-col")}>
                                                    {[<div className={"flex items-start gap-1"}>
                                                        {[<span title={e.title} className={"min-w-0 line-clamp-2 break-words text-sm font-semibold text-slate-900 dark:text-white transition-colors"}>
                                                            {e.title}
                                                          </span>, d ? <span className={"shrink-0 leading-5 text-xs font-semibold text-green-500"}>
                                                              {<LinguiReact.O id={"p6NueD"} />}
                                                            </span> : null, J.includes(e.id) ? <span className={"mt-0.5 shrink-0 p-0.5 text-white bg-green-600 dark:bg-green-500 rounded-full flex items-center justify-center"} data-tooltip-id={"global"} data-tooltip-content={N({
                                id: "OtTlfU"
                              })}>
                                                              {<CheckIcon className={"w-2.5 h-2.5"} />}
                                                            </span> : null]}
                                                      </div>, <div className={"flex items-center gap-2"}>
                                                        {[<ModelCapabilityIndicatorsApi.f modelInfo={e} />, showModelSettingIndicators ? <ShowCustomParamsIndicatorShowLimitsIndicatorView showCustomParamsIndicator={l} showLimitsIndicator={i} /> : null]}
                                                      </div>]}
                                                  </div>]}
                                              </div>}
                                          </div>, <div className={(0, ChatUtilitiesApi.joinClassNames)("ms-auto flex items-center space-x-2 relative", I ? "pointer-events-none" : "")}>
                                            {S ? <Dragging.f className={"w-5 h-5"} /> : showToggleInstalled ? <ConfigurableToggleSwitch data-element-id={"models-list-model-installed-toggle"} enabled={e.installed} setEnabled={() => {
                          e.installed ? onToggleModelInstalled({
                            modelID: e.id,
                            enabled: false
                          }) : onToggleModelInstalled({
                            modelID: e.id,
                            enabled: true
                          });
                        }} locked={I || updateModelSettingLoading || J.includes(e?.id) && e.installed} data-tooltip-id={"global"} data-tooltip-content={J.includes(e?.id) && e.installed ? N({
                          id: "t620--"
                        }) : null} /> : null}
                                          </div>]}
                                      </div>}
                                  </LazyRenderContainer>}
                              </div>}
                          </SortableItem>;
            })}
                    </div>}
                </div>}
            </DndKitSortable.V>}
        </Dragging2.f>]}
    </div>;
}
