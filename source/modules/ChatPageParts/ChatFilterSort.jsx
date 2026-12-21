import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import { useChatUniqeTags, Translation, InteractionHooksApi, uc, SidebarThemeHookApi, ApplicationConstantsApi, Locale, HeadlessuiReact4, AccountSection1, ChatUtilitiesApi, WidthHeightView24, HeadlessuiReact5, TabBarApi, SearchInputApi, HeadlessuiReact9, uf, ChevronDownIconApi, LabeledCheckboxApi, ModelAndProviderIconsApi, up, ux, ThemedButtonApi, ug } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export const ChatFilterSort = ({
  tags = [],
  setTags,
  models = [],
  selectedModelIDs = [],
  setSelectedModelIDs,
  selectedOption,
  setSelectedOption
}) => {
  let [chatUniqeTags] = useChatUniqeTags([]),
    {
      i18n
    } = (0, Translation.z)(),
    [d, c] = (0, React.useState)("filter"),
    [u, m] = (0, React.useState)(tags),
    [x, p] = (0, React.useState)(""),
    [b, j] = (0, React.useState)(selectedModelIDs),
    [v, w] = (0, React.useState)(selectedOption),
    y = (0, InteractionHooksApi.k)(x, 500).toLowerCase(),
    k = (0, React.useMemo)(() => chatUniqeTags.filter(e => e.name.toLowerCase().includes(y)), [y, chatUniqeTags]),
    N = (0, React.useMemo)(() => models.filter(e => e.title.toLowerCase().includes(y)), [y, models]),
    C = N.length > 0 || k.length > 0,
    _ = tags.length > 0 || selectedModelIDs.length > 0,
    O = selectedOption !== uc,
    S = _ || O,
    [L] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$),
    M = [{
      id: "filter",
      label: Locale.f._({
        id: "o7J4JM"
      })
    }, {
      id: "sort",
      label: Locale.f._({
        id: "f6Hub0"
      })
    }],
    I = M.find(e => e.id === d);
  return <HeadlessuiReact4.V className={"relative"}>
        {({
      open,
      close
    }) => <ReactJsxRuntime.Fragment>
            {[<HeadlessuiReact4.J data-element-id={"chat-filter-sort-button"} onClick={() => {
        open || (0, AccountSection1.f)("sidebar-buttons", {
          type: "filter-sort"
        }), m(tags), j(selectedModelIDs), w(selectedOption), p("");
      }} aria-label={Locale.f._({
        id: "QrWSOW"
      })} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
        id: "QrWSOW"
      })} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === L ? "text-white sm:hover:bg-white/20" : "text-slate-900 sm:hover:bg-slate-900/20 dark:text-white sm:dark:hover:bg-white/20", "always-dark" === L ? open ? "bg-white/25" : "" : open ? "bg-slate-900/25 dark:bg-white/25" : "", "relative p-2 rounded-lg justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 aspect-square transition-colors")}>
                {[<div className={"relative flex items-center justify-center"}>
                    {<WidthHeightView24 className={"w-5 h-5 flex-shrink-0"} />}
                  </div>, S && <span className={"absolute bottom-2 end-2 w-2 h-2 rounded-full bg-orange-500"} />]}
              </HeadlessuiReact4.J>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                {<HeadlessuiReact4.P data-element-id={"chat-filter-sort-menu"} anchor={"bottom end"} className={"antialiased [--anchor-padding:1rem] [--anchor-gap:4px] z-[60] w-[calc(100vw-2rem)] sm:w-[320px] p-2 ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none"}>
                    {<div data-element-id={"chat-filter-sort-panel"} className={"text-slate-900 dark:text-white flex flex-col gap-2"}>
                        {[<div className={"-mx-2 -mt-2"}>
                            {<TabBar data-element-id={"chat-filter-sort-tabs"} tabList={M} selectedTab={I} setSelectedTab={e => c(e.id)} />}
                          </div>, "filter" === d ? <div className={"flex flex-col gap-2"}>
                              {[<SearchInput data-element-id={"chat-filter-search-input"} placeholder={Locale.f._({
                id: "A1taO8"
              })} type={"search"} autoComplete={"off"} value={x} onChange={e => p(e.target.value)} />, <div className={"max-h-[260px] overflow-y-auto custom-scrollbar"}>
                                  {[N.length > 0 ? <HeadlessuiReact9.l defaultOpen={true}>
                                        {({
                    open: e
                  }) => <ReactJsxRuntime.Fragment>
                                            {[<HeadlessuiReact9.b data-element-id={"chat-filter-models-toggle"} className={uf}>
                                                {[<span>
                                                    {[<Translation.O id={"__nm2_"} />, " (", N.length, ")"]}
                                                  </span>, <ChevronDownIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3.5 h-3.5 transition-transform", e ? "rotate-180" : "")} />]}
                                              </HeadlessuiReact9.b>, <HeadlessuiReact9.B data-element-id={"chat-filter-models-list"} role={"group"}>
                                                {N.map(e => {
                        let t = b.includes(e.id);
                        return <LabeledCheckbox data-element-id={"chat-filter-model-checkbox"} data-element-key={e.id} checked={t} label={<span className={"flex items-center gap-1.5 min-w-0"}>
                                                          {[<ModelAndProviderIconsApi.f model={e.id} defaultURL={e.iconUrl} size={"size4"} />, <span className={"truncate"}>
                                                              {e.title}
                                                            </span>]}
                                                        </span>} containerClassName={up} labelClassName={"min-w-0 truncate"} onChange={() => j(s => t ? s.filter(t => t !== e.id) : [...s, e.id])} key={e.id} />;
                      })}
                                              </HeadlessuiReact9.B>]}
                                          </ReactJsxRuntime.Fragment>}
                                      </HeadlessuiReact9.l> : null, k.length > 0 ? <HeadlessuiReact9.l defaultOpen={true}>
                                        {({
                    open: e
                  }) => <ReactJsxRuntime.Fragment>
                                            {[<HeadlessuiReact9.b data-element-id={"chat-filter-tags-toggle"} className={uf}>
                                                {[<span>
                                                    {[<Translation.O id={"OYHzN1"} />, " (", k.length, ")"]}
                                                  </span>, <ChevronDownIcon className={(0, ChatUtilitiesApi.joinClassNames)("w-3.5 h-3.5 transition-transform", e ? "rotate-180" : "")} />]}
                                              </HeadlessuiReact9.b>, <HeadlessuiReact9.B data-element-id={"chat-filter-tags-list"} role={"group"}>
                                                {k.map(e => {
                        let t = !!u.find(t => t.name === e.name);
                        return <LabeledCheckbox data-element-id={"chat-filter-tag-checkbox"} data-element-key={e.id} checked={t} label={<span className={"flex items-center gap-1.5 min-w-0"}>
                                                          {[<span className={"w-4 h-4 flex items-center justify-center flex-shrink-0"}>
                                                              {<span className={"w-2.5 h-2.5 rounded-full"} style={{
                              backgroundColor: (0, ChatUtilitiesApi.aF)(e.name)
                            }} />}
                                                            </span>, <span className={"truncate"}>
                                                              {e.name}
                                                            </span>]}
                                                        </span>} containerClassName={up} labelClassName={"min-w-0 truncate"} onChange={() => m(s => t ? s.filter(t => t.id !== e.id) : [...s, e])} key={e.id} />;
                      })}
                                              </HeadlessuiReact9.B>]}
                                          </ReactJsxRuntime.Fragment>}
                                      </HeadlessuiReact9.l> : null, C ? null : <p className={"text-sm text-center text-slate-600 dark:text-slate-400 py-4"}>
                                        {<Translation.O id={"AxPAXW"} />}
                                      </p>]}
                                </div>]}
                            </div> : null, "sort" === d ? <div className={"flex flex-col gap-2"}>
                              {[<div className={"px-2 pt-1 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide"}>
                                  {<Translation.O id={"_HgF9q"} />}
                                </div>, <div data-element-id={"chat-filter-sort-options-list"} className={"max-h-[200px] overflow-y-auto custom-scrollbar"}>
                                  {ux.map(e => <label data-element-id={"chat-filter-sort-option-item"} data-element-key={e.id} className={up} key={e.id}>
                                      {[<input data-element-id={"chat-filter-sort-option-input"} type={"radio"} checked={e.id === v} className={"h-5 w-5 bg-slate-100 border-slate-400 text-blue-600 focus:ring-blue-600 cursor-pointer"} onChange={() => w(e.id)} />, <span className={"truncate font-semibold"}>
                                          {i18n._(e.name)}
                                        </span>]}
                                    </label>)}
                                </div>]}
                            </div> : null, <div className={"pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-end items-center gap-1"}>
                            {[<ThemedButton data-element-id={"chat-filter-sort-reset-button"} theme={"transparent"} className={(0, ChatUtilitiesApi.joinClassNames)(ug, "me-auto")} onClick={() => {
                m([]), j([]), w(uc);
              }}>
                                {<Translation.O id={"OfhWJH"} />}
                              </ThemedButton>, <ThemedButton data-element-id={"chat-filter-sort-cancel-button"} theme={"transparent"} className={ug} onClick={() => {
                m(tags), j(selectedModelIDs), w(selectedOption), p(""), close();
              }}>
                                {<Translation.O id={"dEgA5A"} />}
                              </ThemedButton>, <ThemedButton data-element-id={"chat-filter-sort-apply-button"} className={ug} onClick={() => {
                setTags(u), setSelectedModelIDs(b), setSelectedOption(v), p(""), close();
              }}>
                                {<Translation.O id={"DB8zMK"} />}
                              </ThemedButton>]}
                          </div>]}
                      </div>}
                  </HeadlessuiReact4.P>}
              </HeadlessuiReact5.I>]}
          </ReactJsxRuntime.Fragment>}
      </HeadlessuiReact4.V>;
};
