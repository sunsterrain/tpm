import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import { ChatUtilitiesApi, ChatPageView25, ChevronLeftIconApi, Translation, ChevronDownIconApi, ChevronRightIconApi, SidebarIconButtonSection1, UuidUtilitiesApi, Locale, WidthHeightView21, HeadlessuiReact, MoreVerticalIconApi, HeadlessuiReact5, FillSecondaryfillView7, FillSecondaryfillView8, DataView } from "../../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as React from "react";
import { SetFolderOpenStateSetFolderListView } from "../SetFolderOpenStateSetFolderListView.jsx";
export function renderSidebarMiddlePart({
  chatsLoaded,
  K,
  viewArchivedChats,
  setViewArchivedChats,
  eb,
  eO,
  tr,
  setFolderCategoryExpanded,
  folderCategoryExpanded,
  Q,
  eg,
  folderList4,
  setSavedFolderOpenState,
  filteredChats,
  moveChatsToFolder,
  tm,
  compactSidebarLine,
  tc
}) {
  return <div data-element-id={"sidebar-middle-part"} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)(chatsLoaded ? "opacity-100" : "opacity-0", "overflow-y-auto overflow-x-hidden grow transition-opacity") || "")}>
                    {<ChatPageView25>
                        {[!K && viewArchivedChats ? <ReactJsxRuntime.Fragment>
                              {[<button data-element-id={"sidebar-archived-back-button"} onClick={() => setViewArchivedChats(!viewArchivedChats)} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("rounded-lg cursor-default px-2 py-2 text-sm text-center mb-2 font-semibold w-full transition-colors flex items-center justify-center gap-1", "always-dark" === eb ? "text-white/70 hover:text-white" : "text-slate-900/70 hover:text-slate-900 dark:text-white/70 dark:hover:text-white") || "")}>
                                  {[<ChevronLeftIcon className={"inline-block w-3 h-3"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                      {<Translation.O id={"qn5Xo4"} />}
                                    </span>]}
                                </button>, <p className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("font-semibold px-2 py-2", "always-dark" === eb ? "text-white" : "dark:text-slate-300 text-slate-900") || "")}>
                                  {<Translation.O id={"_KP5IY"} values={{
            0: eO.length
          }} />}
                                </p>]}
                            </ReactJsxRuntime.Fragment> : null, !(viewArchivedChats && 0 === tr.length) && <div onClick={() => {
        setFolderCategoryExpanded(e => !e);
      }} data-element-id={"folders-category-toggle-button"} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "sm:hover:bg-white/10 sm:active:bg-white/15" : "sm:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:sm:hover:bg-white/10 dark:sm:active:bg-white/15", "flex items-center justify-between pe-0.5 rounded-lg") || "")}>
                              {[<span className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("cursor-default font-semibold text-sm px-2 py-2.5 flex items-center justify-start gap-2", "always-dark" === eb ? "text-white" : "dark:text-slate-300 text-slate-900") || "")}>
                                  {[folderCategoryExpanded ? <ChevronDownIcon className={"w-3 h-3"} /> : <ChevronRightIcon className={"w-3 h-3"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                      {<Translation.O id={"HSh8u_"} />}
                                    </span>, <span className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "text-white/70 bg-white/10" : "text-slate-900/70 bg-slate-900/10 dark:text-white/70 dark:bg-white/10", "whitespace-nowrap text-xs h-4 px-1 rounded-full flex items-center justify-center") || "")}>
                                      {tr.filter(e => !e.parentID).length}
                                    </span>]}
                                </span>, <div className={"jsx-7078ffb922cb3c38  flex items-center justify-center px-2 gap-2"}>
                                  {[<SidebarIconButtonSection1.f onClick={e => {
            let t;
            e.stopPropagation(), setFolderCategoryExpanded(true), t = "fo-" + (0, UuidUtilitiesApi.f)(), Q(e => {
              let s = [...e].sort((e, t) => (e.order || 0) - (t.order || 0));
              return [{
                id: t,
                title: Locale.f._({
                  id: "-VXUp8"
                }),
                createdAt: new Date(),
                updatedAt: new Date(),
                syncedAt: null
              }, ...s].map((e, t) => ({
                ...e,
                order: t
              }));
            }), setFolderCategoryExpanded(true), eg(e => new Set([...e, t]));
          }} data-element-id={"create-new-folder"} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
            id: "LVG0PJ"
          })} icon={WidthHeightView21} size={"small"} aria-label={Locale.f._({
            id: "LVG0PJ"
          })} />, <HeadlessuiReact.k as={"div"} className={"relative inline-block text-start"}>
                                      {[<HeadlessuiReact.b data-element-id={"sidebar-folders-menu-button"} aria-label={Locale.f._({
              id: "oQ_KtC"
            })} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400" : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50", "flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto")} onClick={e => e.stopPropagation()}>
                                          {<MoreVerticalIcon className={"w-4 h-4"} />}
                                        </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                                          {<HeadlessuiReact.e data-element-id={"sidebar-folders-menu"} modal={false} anchor={"bottom end"} className={"z-[70] rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-opacity-5 focus:outline-none  ring-1 ring-slate-200 dark:ring-white/[15%] p-2"}>
                                              {[<HeadlessuiReact.d>
                                                  {<button data-element-id={"sidebar-folders-expand-all-menu-item"} onClick={e => {
                    e.stopPropagation();
                    let t = (0, ChatUtilitiesApi.asArray)(folderList4).map(e => e.id),
                      s = {};
                    t.forEach(e => {
                      s[e] = true;
                    }), setSavedFolderOpenState(e => ({
                      ...e,
                      ...s
                    }));
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "group flex w-full items-center rounded-md px-2 py-2 text-sm") || "")}>
                                                      {[<FillSecondaryfillView7 className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"OlAl5i"} />]}
                                                    </button>}
                                                </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                  {<button data-element-id={"sidebar-folders-collapse-all-menu-item"} onClick={e => {
                    e.stopPropagation();
                    let t = (0, ChatUtilitiesApi.asArray)(folderList4).map(e => e.id),
                      s = {};
                    t.forEach(e => {
                      s[e] = false;
                    }), setSavedFolderOpenState(e => ({
                      ...e,
                      ...s
                    }));
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "group flex w-full items-center rounded-md px-2 py-2 text-sm") || "")}>
                                                      {[<FillSecondaryfillView8 className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"qvWGzP"} />]}
                                                    </button>}
                                                </HeadlessuiReact.d>]}
                                            </HeadlessuiReact.e>}
                                        </HeadlessuiReact5.I>]}
                                    </HeadlessuiReact.k>]}
                                </div>]}
                            </div>, 0 === filteredChats.length && 0 === (0, ChatUtilitiesApi.asArray)(folderList4).length ? K ? <div className={"jsx-7078ffb922cb3c38 space-y-1 text-gray-500 text-center my-2"}>
                                {[<p className={"jsx-7078ffb922cb3c38 text-sm"}>
                                    {<Translation.O id={"Ev2r9A"} />}
                                  </p>, <p className={"jsx-7078ffb922cb3c38 text-xs"}>
                                    {<Translation.O id={"tSEkZI"} values={{
            searchKeyword: K
          }} />}
                                  </p>]}
                              </div> : <div className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "border-slate-900/20 text-white/70" : "border-slate-900/20 text-slate-900/60 dark:border-white/20 dark:text-white/70", "text-center space-y-1 flex flex-col items-center justify-center p-4 border-dashed border-2 rounded-lg mx-2 my-2") || "")}>
                                {[<p className={"jsx-7078ffb922cb3c38 text-sm"}>
                                    {<Translation.O id={"nfEdoc"} />}
                                  </p>, <p className={"jsx-7078ffb922cb3c38 text-xs"}>
                                    {<Translation.O id={"zOYG6Z"} />}
                                  </p>]}
                              </div> : null, <SetFolderOpenStateSetFolderListView setFolderOpenState={setSavedFolderOpenState} setFolderList={Q} moveChatsToFolder={moveChatsToFolder}>
                            {[folderCategoryExpanded ? tr.filter(e => !e.parentID || !tr.some(t => t.id === e.parentID)).map(tm) : null, <DataView id={"ROOT"} data={{
          folderID: "ROOT",
          position: "inside",
          depth: -1
        }} className={(0, ChatUtilitiesApi.joinClassNames)("min-h-[40px] flex-1", compactSidebarLine ? "" : "space-y-2 mt-2")}>
                                {tc("ROOT", 0)}
                              </DataView>]}
                          </SetFolderOpenStateSetFolderListView>]}
                      </ChatPageView25>}
                  </div>;
}
