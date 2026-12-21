import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ArchiveBoxIcon } from "../../icons/ArchiveBoxIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { ChatUtilitiesApi, Locale, Translation, SidebarIconButtonSection1, MirrorInRtlWidthView, ClockSearchAndUtilityIconsSection1, CloseIconApi, AccountSection1, ListLayoutIconApi, ReactIconsMediumPackApi, HeadlessuiReact, ChevronDownIconApi, HeadlessuiReact5, WidthHeightView22, ArchiveBoxIconApi, SkillInstallationDialogSection1, WidthHeightView18, TrashIconApi } from "../../ChatPage.jsx";
import { IconIconPositionView } from "../IconIconPositionView.jsx";
import { WidthHeightView7 } from "../WidthHeightView7.jsx";
import { UserProfileImageView } from "../UserProfileImageView.jsx";
import { ChatFilterSort } from "../ChatFilterSort.jsx";
import * as React from "react";
export function renderSidebarBeginningPart({
  eb,
  eJ,
  ev,
  hostConfig,
  onProfileClick,
  th,
  setSidebarOpen,
  K,
  V,
  eF,
  e1,
  eB,
  tags,
  setTags,
  eU,
  selectedModelIDs,
  setSelectedModelIDs,
  selectedChatSortOption,
  setSelectedChatSortOption,
  eq,
  filteredChats,
  eW,
  ew,
  moveChatsToFolder,
  viewArchivedChats,
  onUnarchiveMultipleChats,
  onArchiveMultipleChats,
  onExportChats,
  e$,
  onDeleteChats,
  eY
}) {
  return <div className={"jsx-7078ffb922cb3c38 flex-shrink-0"}>
                    {<div data-element-id={"sidebar-beginning-part"} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "bg-[--workspace-color]" : "bg-slate-100 dark:bg-[--workspace-color]", "p-2 space-y-3") || "")}>
                        {[<div className={"jsx-7078ffb922cb3c38 flex items-center justify-center gap-x-2 @container"}>
                            {[<IconIconPositionView onClick={eJ} data-element-id={"new-chat-button-in-side-bar"} text={Locale.f._({
          id: "hIQkLb"
        })} icon={WidthHeightView7} iconPosition={"first"} size={"medium"} className={"w-full !px-2 @[250px]:!ps-3 @[250px]:!pe-4"} textClassName={"hidden @[250px]:inline"} style={{
          backgroundColor: (0, ChatUtilitiesApi.f7)({
            hue: ev
          })
        }} />, (0, ChatUtilitiesApi.isChatFeatureEnabled)("yourProfile", hostConfig.chatFeatures) ? <button data-element-id={"sidebar-chat-profiles-button"} onClick={onProfileClick} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "hover:bg-white/20 focus:bg-white/20" : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20", "p-1 -m-1 cursor-default group flex items-center justify-center font-medium flex-col focus:outline-none focus:ring-0 rounded-[15px] flex-shrink-0 focus:outline-0 transition-colors") || "")}>
                                  {[<UserProfileImageView className={"w-11 h-11 rounded-xl"} />, <span className={"jsx-7078ffb922cb3c38 sr-only"}>
                                      {<Translation.O id={"lO1Uso"} />}
                                    </span>]}
                                </button> : null, th ? null : <SidebarIconButtonSection1.f data-element-id={"sidebar-close-button"} onClick={() => setSidebarOpen(false)} aria-label={Locale.f._({
          id: "62Ciis"
        })} icon={MirrorInRtlWidthView} size={"extra-medium"} />]}
                          </div>, <div className={"jsx-7078ffb922cb3c38 h-11 justify-start items-center gap-2 inline-flex w-full"}>
                            {[<div className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("w-[calc(100%-80px)]", "flex h-full items-center relative transition-[width] ease-in-out") || "")}>
                                {[<input data-element-id={"search-chats-bar"} type={"text"} placeholder={Locale.f._({
            id: "a4xYoA"
          })} value={K} onChange={e => V(e.target.value)} onKeyDown={e => {
            27 === e.keyCode && V("");
          }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("w-full grow h-full ps-8 pe-6 text-base leading-normal rounded-xl col-start-1 row-start-1 border-0 focus:ring-2 focus:ring-blue-600 focus:ring-inset", "always-dark" === eb ? "placeholder:text-white/70 text-white bg-[color:--sidebar-color] " : "dark:placeholder:text-white/70 placeholder:text-slate-500 text-slate-900 bg-slate-900/10 dark:text-white dark:bg-[color:--sidebar-color] ") || "")} />, <span className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("pointer-events-none absolute inset-x-0 ps-2 self-center justify-self-start", "always-dark" === eb ? "text-white/70" : "dark:text-white/70 text-slate-500") || "")}>
                                    {<ClockSearchAndUtilityIconsSection1.f className={"h-5 w-5"} />}
                                  </span>, <button data-element-id={"sidebar-search-clear-button"} aria-label={Locale.f._({
            id: "V8yTm6"
          })} onClick={() => V("")} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "text-white" : "dark:text-white text-slate-500", K ? "block" : "hidden", "ms-auto transition-all me-2 w-4 h-4 absolute inset-x-0 self-center justify-self-end focus-visible:outline-blue-600") || "")}>
                                    {<CloseIcon className={"w-4 h-4"} />}
                                  </button>]}
                              </div>, <div className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("opacity-100 w-auto", "flex items-center shrink-0 transition-all") || "")}>
                                {[eF ? <SidebarIconButtonSection1.f onClick={e1} data-element-id={"select-chats-symbol"} icon={CloseIcon} size={"medium"} aria-label={Locale.f._({
            id: "dEgA5A"
          })} /> : <SidebarIconButtonSection1.f onClick={() => {
            (0, AccountSection1.f)("sidebar-buttons", {
              type: "select-multiple"
            }), eB(true);
          }} data-element-id={"select-chats-symbol"} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
            id: "hJGyn0"
          })} icon={ListLayoutIcon} size={"medium"} aria-label={Locale.f._({
            id: "hJGyn0"
          })} />, <ChatFilterSort tags={tags} setTags={setTags} models={eU} selectedModelIDs={selectedModelIDs} setSelectedModelIDs={setSelectedModelIDs} selectedOption={selectedChatSortOption} setSelectedOption={setSelectedChatSortOption} />]}
                              </div>]}
                          </div>, tags.length > 0 || selectedModelIDs.length > 0 ? <div className={"jsx-7078ffb922cb3c38 gap-2 flex flex-wrap items-center"}>
                              {[tags.map((e, t) => <button data-element-id={"sidebar-tag-filter-button"} data-element-key={e.id} onClick={t => {
          setTags(t => t.filter(t => t.name !== e.name));
        }} style={{
          backgroundColor: (0, ChatUtilitiesApi.aF)(e.name)
        }} className={"jsx-7078ffb922cb3c38 cursor-default text-white text-xs space-x-1 flex items-center px-1 py-[2px] rounded-sm whitespace-nowrap hover:opacity-70"} key={e.id}>
                                    {[<span className={"jsx-7078ffb922cb3c38"}>
                                        {e.name}
                                      </span>, <ReactIconsMediumPackApi.q />]}
                                  </button>), selectedModelIDs.map(e => {
          let t = eU.find(t => t.id === e);
          return <button data-element-id={"sidebar-model-filter-button"} data-element-key={e} onClick={() => {
            setSelectedModelIDs(t => t.filter(t => t !== e));
          }} className={"jsx-7078ffb922cb3c38 cursor-default bg-slate-500 text-white text-xs space-x-1 flex items-center px-1 py-[2px] rounded-sm whitespace-nowrap max-w-full hover:opacity-70"} key={e}>
                                      {[<span className={"jsx-7078ffb922cb3c38 truncate"}>
                                          {t?.title || e}
                                        </span>, <CloseIcon className={"w-3 h-3 shrink-0"} />]}
                                    </button>;
        })]}
                            </div> : null, eF && <div className={"jsx-7078ffb922cb3c38 flex w-full gap-x-2 items-center"}>
                              {[<input data-element-id={"sidebar-select-all-checkbox"} type={"checkbox"} checked={eq.length > 0 && eq.length === filteredChats.length} onChange={() => {
          eq.length !== filteredChats.length ? eW(filteredChats.map(e => e.id)) : eW([]);
        }} className={"jsx-7078ffb922cb3c38 w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"} />, <HeadlessuiReact.k as={"div"} className={"relative w-full grow"}>
                                  {[<HeadlessuiReact.b data-element-id={"sidebar-bulk-action-menu-button"} disabled={!eq.length} className={(0, ChatUtilitiesApi.joinClassNames)("w-full rounded-lg border ps-3.5 pe-2.5 group flex items-center justify-center h-9 text-center text-sm font-semibold leading-tight gap-x-1.5 transition-all cursor-default disabled:bg-transparent", "always-dark" === eb ? "hover:bg-gray-500 disabled:border-neutral-600 disabled:text-neutral-500 border-slate-600 text-white hover:bg-white/20 active:bg-white/25" : "text-slate-900 border-slate-400 hover:bg-slate-900/10 active:bg-slate-900/15 disabled:text-neutral-400 disabled:border-neutral-300 dark:disabled:border-neutral-600 dark:disabled:text-neutral-500 dark:border-slate-600 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25")}>
                                      {[<span className={"jsx-7078ffb922cb3c38 flex items-center gap-0.5"}>
                                          {[<Translation.O id={"s68EDj"} />, <span className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("text-sm font-medium leading-tight", "always-dark" === eb ? "group-disabled:text-neutral-500 text-slate-400 " : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 ") || "")}>
                                              {["(", eq.length, ")"]}
                                            </span>]}
                                        </span>, <ChevronDownIcon className={"w-[18px] h-[18px] flex-shrink-0"} aria-hidden={"true"} />]}
                                    </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                                      {<HeadlessuiReact.e data-element-id={"sidebar-bulk-action-menu"} modal={false} className={"absolute z-40 end-0 start-0 top-full mt-2 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"}>
                                          {<div className={"jsx-7078ffb922cb3c38 px-1 py-1 "}>
                                              {[<HeadlessuiReact.d>
                                                  {<button data-element-id={"sidebar-bulk-move-menu-item"} onClick={() => {
                    ew({
                      onFolderSelected: async e => {
                        await moveChatsToFolder(eq, "ROOT" === e ? null : e), e1();
                      }
                    });
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900") || "")}>
                                                      {[<WidthHeightView22 className={"w-4 h-4"} aria-hidden={"true"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                                          {<Translation.O id={"_DMBqC"} />}
                                                        </span>]}
                                                    </button>}
                                                </HeadlessuiReact.d>, viewArchivedChats ? <HeadlessuiReact.d>
                                                    {<button data-element-id={"sidebar-bulk-unarchive-menu-item"} onClick={() => {
                    onUnarchiveMultipleChats(eq), e1();
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900") || "")}>
                                                        {[<ArchiveBoxIcon className={"w-4 h-4"} aria-hidden={"true"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                                            {<Translation.O id={"5JOLV9"} />}
                                                          </span>]}
                                                      </button>}
                                                  </HeadlessuiReact.d> : <HeadlessuiReact.d>
                                                    {<button data-element-id={"sidebar-bulk-archive-menu-item"} onClick={() => {
                    onArchiveMultipleChats(eq), e1();
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900") || "")}>
                                                        {[<SkillInstallationDialogSection1.f className={"w-4 h-4"} aria-hidden={"true"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                                            {<Translation.O id={"B495Gs"} />}
                                                          </span>]}
                                                      </button>}
                                                  </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                  {<button data-element-id={"sidebar-bulk-export-menu-item"} onClick={() => {
                    onExportChats(eq);
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900") || "")}>
                                                      {[<WidthHeightView18 className={"w-4 h-4"} aria-hidden={"true"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                                          {<Translation.O id={"GS-Mus"} />}
                                                        </span>]}
                                                    </button>}
                                                </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                  {<button data-element-id={"sidebar-bulk-delete-menu-item"} onClickCapture={e => {
                    e$ ? (onDeleteChats(eq), e1()) : (e.stopPropagation(), eY(true));
                  }} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-red-600 data-[focus]:text-white text-red-500", e$ && "!bg-red-500 text-white") || "")}>
                                                      {[<TrashIcon className={"w-4 h-4"} aria-hidden={"true"} />, <span className={"jsx-7078ffb922cb3c38"}>
                                                          {e$ ? <Translation.O id={"Aqw8Kb"} /> : <Translation.O id={"cnGeoo"} />}
                                                        </span>]}
                                                    </button>}
                                                </HeadlessuiReact.d>]}
                                            </div>}
                                        </HeadlessuiReact.e>}
                                    </HeadlessuiReact5.I>]}
                                </HeadlessuiReact.k>]}
                            </div>]}
                      </div>}
                  </div>;
}
