import { TrashIcon } from "../icons/TrashIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import * as React from "react";
import { Locale, ChatRuntimeContextApi, ChatUtilitiesApi, SidebarThemeHookApi, ApplicationConstantsApi, ExamplesFolderLocalizationApi, DepthView, WidthHeightView16, MemoryDetailDialogSection1, ReactTextareaAutosize, ResolvedImageAndCharacterAvatarApi, ModelAndProviderIconsApi, DocumentIconApi, ChatStorageSection15, SidebarIconButtonSection1, CheckIconApi, CloseIconApi, ChatStorageSection13, HeadlessuiReact, MoreVerticalIconApi, HeadlessuiReact5, WidthHeightView21, Translation, SettingsGearIconApi, EditPencilIconApi, WidthHeightView22, TrashIconApi } from "../ChatPage.jsx";
export const ChatFolder = ({
  onEdit,
  onDeleteFolder,
  onProjectSettingsClick,
  onMoveToFolder,
  folder,
  dragHandle,
  onAddNewChat,
  onAddNewFolder,
  getAgentByID,
  depth = 0,
  isNewlyCreated = false,
  onEditStarted,
  open,
  setOpen,
  compactStyle
}) => {
  let [b, j] = (0, React.useState)(false),
    [v, w] = (0, React.useState)(folder?.title || Locale.f._({
      id: "-VXUp8"
    })),
    y = (0, React.useRef)(null),
    spanRef = (0, React.useRef)(null),
    N = (0, React.useRef)(false),
    [C, _] = (0, React.useState)(false),
    O = (0, ChatRuntimeContextApi.s)(),
    S = (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", O.serverHostConfig?.chatFeatures) ? folder.settings?.model : null,
    [L] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$),
    M = () => {
      onEdit({
        ...folder,
        title: v,
        updatedAt: new Date(),
        syncedAt: null
      }), w(void 0), j(false);
    },
    I = () => {
      w(void 0), j(false);
    },
    A = (0, React.useCallback)(() => {
      j(true), w(folder.title), setTimeout(() => {
        y.current.focus(), y.current.setSelectionRange(0, folder.title?.length || 0);
      }, 100);
    }, [folder.title]);
  (0, React.useEffect)(() => {
    !isNewlyCreated || N.current || b || (N.current = true, A(), onEditStarted?.());
  }, [isNewlyCreated, b, onEditStarted, A]);
  let P = (0, ExamplesFolderLocalizationApi.b)(folder);
  return (0, React.useEffect)(() => {
    if (spanRef.current) {
      let e = spanRef.current;
      _(e.scrollWidth > e.clientWidth);
    }
  }, [P]), <div data-element-id={"chat-folder-item"} data-element-key={folder.id} className={(0, ChatUtilitiesApi.joinClassNames)("relative")} style={{
    paddingInlineStart: `${16 * depth}px`
  }}>
        {[<DepthView depth={depth} />, <div data-element-id={"chat-folder"} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === L ? "text-white sm:hover:bg-white/10" : "text-slate-900 sm:hover:bg-slate-900/10 dark:text-white sm:dark:hover:bg-white/10", b ? null : "select-none touch-manipulation [-webkit-touch-callout:none]", "w-full flex items-center gap-x-1 justify-between h-fit sm:hover:rounded-lg group")} {...b ? void 0 : {
      ...dragHandle?.attributes,
      ...dragHandle?.listeners
    }}>
            {[<button data-element-id={"chat-folder-toggle-button"} onClick={() => {
        b || setOpen(!open);
      }} className={"ps-2 py-2 cursor-default flex items-center justify-start space-x-2 min-w-0 w-full text-sm"}>
                {[open ? <WidthHeightView16 className={"text-slate-400 h-6 w-6 flex-shrink-0"} /> : <MemoryDetailDialogSection1.f className={"text-slate-400 h-6 w-6 flex-shrink-0"} />, <span className={"space-y-1 text-start w-full min-w-0 flex items-center justify-center"}>
                    {b ? <ReactTextareaAutosize.f data-element-id={"chat-folder-title-textarea"} dir={"auto"} type={"text"} ref={y} value={void 0 === v ? folder.title : v} onKeyDown={e => {
            "Enter" === e.key && (e.preventDefault(), M()), "Escape" === e.key && (e.preventDefault(), I());
          }} onChange={e => w(e.target.value)} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === L ? "text-white bg-gray-900" : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900", "text-base sm:text-sm font-medium rounded px-0.5 py-px border-0 ring-2 ring-blue-600 focus:ring-2 w-full")} /> : <span className={"text-sm font-medium w-full flex items-center"}>
                        {[<span ref={spanRef} className={"truncate min-w-0 [unicode-bidi:plaintext]"} {...C ? {
              "data-tooltip-id": "global",
              "data-tooltip-content": P || Locale.f._({
                id: "e43Ana"
              })
            } : {}}>
                            {P || Locale.f._({
                id: "e43Ana"
              })}
                          </span>, <span className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === L ? "text-white/70 bg-white/10" : "text-slate-900/70 bg-slate-900/10 dark:bg-white/10 dark:text-white/70", "ms-1 whitespace-nowrap text-xs px-1 rounded-full flex items-center justify-center")}>
                            {folder.childrenCount ?? 0}
                          </span>, folder.settings?.assignedAgentID || S || folder.settings?.systemMessage?.length || folder.settings?.files?.length ? <div className={"flex items-center gap-0.5 ms-2 opacity-70"}>
                              {[folder.settings?.assignedAgentID ? <ResolvedImageAndCharacterAvatarApi.f character={getAgentByID(folder.settings?.assignedAgentID)} size={"size4"} /> : null, S ? <ModelAndProviderIconsApi.f model={S} size={"extra-small"} /> : null, folder.settings?.systemMessage?.length ? <DocumentIcon className={"w-4 h-4"} aria-label={Locale.f._({
                id: "nH6IjX"
              })} /> : null, folder.settings?.files?.length ? <ChatStorageSection15.f className={"w-4 h-4"} aria-label={Locale.f._({
                id: "2_fy8w"
              })} /> : null]}
                            </div> : null]}
                      </span>}
                  </span>]}
              </button>, <div>
                {b ? <div className={"flex items-center justify-center gap-x-0 sm:gap-x-0.5 pe-2"}>
                    {[<SidebarIconButtonSection1.f data-element-id={"chat-folder-title-confirm-button"} onClick={M} icon={CheckIcon} aria-label={Locale.f._({
            id: "WADQsp"
          })} size={"small"} />, <SidebarIconButtonSection1.f data-element-id={"chat-folder-title-cancel-button"} onClick={I} icon={CloseIcon} aria-label={Locale.f._({
            id: "ifkrYE"
          })} size={"small"} />]}
                  </div> : <div className={"flex items-center justify-center gap-x-0.5 pe-2 sm:opacity-0 group-hover:opacity-100 transition"}>
                    {[<SidebarIconButtonSection1.f data-element-id={"chat-folder-new-chat-button"} onClick={() => {
            onAddNewChat(), setOpen(true);
          }} icon={ChatStorageSection13.f} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
            id: "q2-WzE"
          })} aria-label={Locale.f._({
            id: "q2-WzE"
          })} size={"small"} />, <HeadlessuiReact.k as={"div"} className={"relative inline-block text-start"}>
                        {[<HeadlessuiReact.b data-element-id={"chat-folder-menu-button"} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === L ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400" : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50", "flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all")} onClick={e => e.stopPropagation()}>
                            {<MoreVerticalIcon className={"w-4 h-4"} />}
                          </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                            {<HeadlessuiReact.e data-element-id={"chat-folder-menu"} modal={false} anchor={"bottom end"} className={"z-[70] rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-opacity-5 focus:outline-none  ring-1 ring-slate-200 dark:ring-white/[15%] p-2"}>
                                {[<HeadlessuiReact.d>
                                    {<button data-element-id={"chat-folder-new-subfolder-menu-item"} onClick={e => {
                    e.stopPropagation(), onAddNewFolder();
                  }} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "group flex w-full items-center rounded-md px-2 py-2 text-sm")}>
                                        {[<WidthHeightView21 className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"cD8LMQ"} />]}
                                      </button>}
                                  </HeadlessuiReact.d>, (0, ChatUtilitiesApi.isChatFeatureEnabled)("useProjectSettings", O.serverHostConfig?.chatFeatures) ? <HeadlessuiReact.d>
                                      {<button data-element-id={"chat-folder-project-settings-menu-item"} onClick={e => {
                    e.stopPropagation(), onProjectSettingsClick(folder.id);
                  }} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "group flex w-full items-center rounded-md px-2 py-2 text-sm")}>
                                          {[<SettingsGearIcon className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"Wsk5pi"} />]}
                                        </button>}
                                    </HeadlessuiReact.d> : null, <HeadlessuiReact.d>
                                    {<button data-element-id={"chat-folder-rename-menu-item"} onClick={e => {
                    e.stopPropagation(), A();
                  }} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "group flex w-full items-center rounded-md px-2 py-2 text-sm")}>
                                        {[<EditPencilIcon className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"2wxgft"} />]}
                                      </button>}
                                  </HeadlessuiReact.d>, onMoveToFolder ? <HeadlessuiReact.d>
                                      {<button data-element-id={"chat-folder-move-menu-item"} onClick={e => {
                    e.stopPropagation(), onMoveToFolder(folder);
                  }} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "group flex w-full items-center rounded-md px-2 py-2 text-sm")}>
                                          {[<WidthHeightView22 className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"_DMBqC"} />]}
                                        </button>}
                                    </HeadlessuiReact.d> : null, <HeadlessuiReact.d>
                                    {<button data-element-id={"chat-folder-delete-menu-item"} onClick={e => {
                    e.stopPropagation(), onDeleteFolder?.(folder);
                  }} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-red-600 data-[focus]:text-white text-red-600", "group flex w-full items-center rounded-md px-2 py-2 text-sm")}>
                                        {[<TrashIcon className={"me-2 h-4 w-4"} aria-hidden={"true"} />, <Translation.O id={"cnGeoo"} />]}
                                      </button>}
                                  </HeadlessuiReact.d>]}
                              </HeadlessuiReact.e>}
                          </HeadlessuiReact5.I>]}
                      </HeadlessuiReact.k>]}
                  </div>}
              </div>]}
          </div>, open && 0 === folder.childrenCount ? <div data-element-id={"chat-folder-empty-panel"} className={(0, ChatUtilitiesApi.joinClassNames)("ps-6 relative flex flex-col mt-1", compactStyle ? "" : "gap-y-2")}>
              {[<DepthView depth={1} />, <div className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === L ? "text-slate-400 border-slate-600" : "text-slate-500 border-slate-900/30 dark:text-slate-400 dark:border-slate-600", "h-10 flex items-center justify-center mt-2 rounded-md border border-dashed p-2 text-sm font-normal leading-normal text-center mb-2")}>
                  {<span>{<Translation.O id={"lUveJD"} />}</span>}
                </div>]}
            </div> : null]}
      </div>;
};
