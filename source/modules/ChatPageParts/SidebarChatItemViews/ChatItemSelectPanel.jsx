import { OverlappingSquaresIcon } from "../../icons/OverlappingSquaresIcon.jsx";
import { TagIcon } from "../../icons/TagIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { ArchiveBoxIcon } from "../../icons/ArchiveBoxIcon.jsx";
import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { StarOutlineIcon } from "../../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../../icons/StarFilledIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ChatUtilitiesApi, LoadingSpinnerApi, ResolvedImageAndCharacterAvatarApi, ModelAndProviderIconsApi, ReactTextareaAutosize, Locale, AccountSection8, SidebarIconButtonSection1, CheckIconApi, CloseIconApi, HeadlessuiReact, ConfirmationButtonApi, TrashIconApi, StarFilledIconApi, StarOutlineIconApi, MoreVerticalIconApi, HeadlessuiReact5, ArchiveBoxIconApi, Translation, EditPencilIconApi, TagIconApi, WidthHeightView22, OverlappingSquaresIconApi, SkillInstallationDialogSection1, WidthHeightView18, ClockSearchAndUtilityIconsSection6, DateTimeFormattingApi } from "../../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function renderChatItemSelectPanel({
  selected,
  chat,
  S,
  onSelect,
  z,
  thin,
  loading,
  onCheck,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
  A,
  M,
  R,
  U,
  I,
  highlightedTitle,
  syncFailureReason,
  F,
  onDelete,
  P,
  onUnarchive,
  D,
  onOpenTagsPopup,
  onMoveToFolder,
  onDuplicate,
  onArchive,
  onExport,
  showShareMenu,
  onOpenShareChatPopup,
  onSelectTag,
  highlightedPreview
}) {
  return <div data-element-id={`${selected ? "selected" : "custom"}-chat-item`} data-element-key={chat.id} onClick={() => {
    S || onSelect?.(chat);
  }} className={(0, ChatUtilitiesApi.joinClassNames)((({
    selected: e
  }) => "always-dark" === z ? e ? "bg-white/20 text-white" : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20" : e ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white" : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20")({
    selected
  }), thin ? "rounded-lg" : "rounded-xl", "p-2 flex items-center justify-start gap-x-2 min-w-0 w-full text-sm group cursor-default")} role={"button"} tabIndex={"0"} onKeyDown={e => {
    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), e.currentTarget?.click());
  }}>
                {[loading ? <div className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center justify-center flex-shrink-0", thin ? "h-4 w-4 " : "h-9 w-9 ")}>
                      {<LoadingSpinner />}
                    </div> : onCheck ? <div data-element-id={"chat-item-select-panel"} className={""} onClick={e => e.stopPropagation()}>
                      {<div data-element-id={"chat-item-select-button"} onClick={t => onCheck(chat, t)}>
                          {<div className={"pointer-events-none"}>
                              {<input data-element-id={"chat-item-select-checkbox"} type={"checkbox"} checked={checked} onChange={() => {}} className={"w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"} />}
                            </div>}
                        </div>}
                    </div> : thin ? null : <div className={"text-gray-300 flex-shrink-0"}>
                      {chat.character?.avatarURL ? <ResolvedImageAndCharacterAvatarApi.f character={chat.character} size={"rounded-medium"} /> : overrideBotAvatarURL ? <ModelAndProviderIconsApi.f size={"rounded-medium"} defaultURL={overrideBotAvatarURL} /> : <ModelAndProviderIconsApi.f size={"rounded-medium"} model={chat.model} defaultURL={chat.modelInfo?.iconUrl || fallbackAvatarURL} />}
                    </div>, <div className={"flex flex-col gap-y-1 text-start w-full min-w-0"}>
                    {[<div className={"justify-center items-center gap-2.5 flex"}>
                        {[S ? <ReactTextareaAutosize.f data-element-id={"chat-item-title-textarea"} dir={"auto"} type={"text"} ref={A} value={M} onMouseDown={e => {
          e.stopPropagation();
        }} onTouchStart={e => {
          e.stopPropagation();
        }} onKeyDown={e => {
          e.stopPropagation(), "Enter" === e.key && (e.preventDefault(), R()), "Escape" === e.key && (e.preventDefault(), U());
        }} onChange={e => I(e.target.value)} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === z ? "text-white bg-gray-900" : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900", "text-base sm:text-sm font-medium rounded px-0.5 py-px border-0 ring-2 ring-blue-600 focus:ring-2 w-full")} /> : <div className={(0, ChatUtilitiesApi.joinClassNames)("truncate w-full text-sm [unicode-bidi:plaintext]", selected ? "font-semibold" : "font-normal", chat.title ? "" : "italic")}>
                              {highlightedTitle || M || Locale.f._({
            id: "q2-WzE"
          })}
                            </div>, syncFailureReason ? <span className={"flex-shrink-0 text-red-500"} role={"img"} aria-label={F()} data-tooltip-id={"global"} data-tooltip-content={F()}>
                              {<AccountSection8.f className={"w-4 h-4"} />}
                            </span> : null, <div className={"justify-start items-center gap-1.5 flex"}>
                            {S ? <div className={"flex items-center justify-center gap-x-0.5"}>
                                {[<SidebarIconButtonSection1.f data-element-id={"chat-item-title-confirm-button"} icon={CheckIcon} onClick={R} size={"small"} aria-label={Locale.f._({
              id: "WADQsp"
            })} />, <SidebarIconButtonSection1.f data-element-id={"chat-item-title-cancel-button"} icon={CloseIcon} onClick={U} size={"small"} aria-label={Locale.f._({
              id: "ifkrYE"
            })} />]}
                              </div> : <div data-element-id={"chat-item-actions-panel"} onClick={e => e.stopPropagation()}>
                                {<HeadlessuiReact.k as={React.Fragment}>
                                    {({
                open
              }) => <div data-open={open} className={"flex items-center justify-center group"}>
                                        {[<ConfirmationButton data-element-id={"chat-item-delete-button"} onConfirmed={() => onDelete(chat.id)} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === z ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400" : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50", "pointer-fine:opacity-0 pointer-fine:w-0 flex items-center justify-center p-1 rounded-md text-sm leading-none cursor-default transition-all pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto")} aria-label={Locale.f._({
                  id: "pKnsVf"
                })} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                  id: "pKnsVf"
                })}>
                                            {<TrashIcon className={"w-5 h-5 md:w-4 md:h-4"} />}
                                          </ConfirmationButton>, chat.archivedAt ? null : <button data-element-id={"chat-item-favorite-button"} aria-label={chat.favoritedAt ? Locale.f._({
                  id: "MlM6IH"
                }) : Locale.f._({
                  id: "Uh3UT-"
                })} data-tooltip-id={"global"} data-tooltip-content={chat.favoritedAt ? Locale.f._({
                  id: "MlM6IH"
                }) : Locale.f._({
                  id: "Uh3UT-"
                })} onClick={P} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === z ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400" : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50", "flex items-center justify-center aspect-square p-1 hover:bg-white/20 rounded-md cursor-default flex-shrink-0", chat.favoritedAt ? "" : "pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto")}>
                                              {chat.favoritedAt ? <StarFilledIcon className={"text-amber-400 w-5 h-5 md:w-4 md:h-4"} /> : <StarOutlineIcon className={"w-5 h-5 md:w-4 md:h-4"} />}
                                            </button>, <HeadlessuiReact.b data-element-id={"chat-item-menu-button"} aria-label={Locale.f._({
                  id: "t-yDOf"
                })} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === z ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400" : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50", "pointer-fine:opacity-0 pointer-fine:w-0 flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto")}>
                                            {<MoreVerticalIcon className={"w-5 h-5 md:w-4 md:h-4"} />}
                                          </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                                            {<HeadlessuiReact.e data-element-id={"chat-item-menu"} modal={false} anchor={"bottom end"} className={"z-[70] rounded-xl bg-white  dark:bg-[--main-dark-popup-color] shadow-lg ring-opacity-5 focus:outline-none  ring-1 ring-slate-200 dark:ring-white/[15%] p-2"}>
                                                {[chat.archivedAt ? <HeadlessuiReact.d>
                                                      {<button data-element-id={"chat-item-unarchive-menu-item"} className={(0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")} onClick={() => onUnarchive(chat.id)} aria-label={Locale.f._({
                        id: "rOtf7B"
                      })}>
                                                          {[<ArchiveBoxIcon className={"w-4 h-4"} />, <span>
                                                              {<Translation.O id={"5JOLV9"} />}
                                                            </span>]}
                                                        </button>}
                                                    </HeadlessuiReact.d> : <ReactJsxRuntime.Fragment>
                                                      {[<HeadlessuiReact.d>
                                                          {<button data-element-id={"edit-title-button"} onClick={D} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm")}>
                                                              {[<EditPencilIcon className={"w-4 h-4"} />, <span>
                                                                  {<Translation.O id={"8V61zL"} />}
                                                                </span>]}
                                                            </button>}
                                                        </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                          {<button data-element-id={"chat-item-tags-menu-item"} onClick={() => onOpenTagsPopup?.(chat)} className={(0, ChatUtilitiesApi.joinClassNames)("data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white", "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm")}>
                                                              {[<TagIcon className={"w-4 h-4"} />, <span>
                                                                  {chat.tags?.length ? <Translation.O id={"ZRx6Ce"} /> : <Translation.O id={"IKoyMv"} />}
                                                                </span>]}
                                                            </button>}
                                                        </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                          {<button data-element-id={"move-to-folder-button"} className={(0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")} onClick={() => {
                          onMoveToFolder?.(chat);
                        }}>
                                                              {[<WidthHeightView22 className={"w-4 h-4"} />, <span>
                                                                  {<Translation.O id={"_DMBqC"} />}
                                                                </span>]}
                                                            </button>}
                                                        </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                          {<button data-element-id={"duplicate-chat-button"} onClick={() => onDuplicate(chat.id)} className={(0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")}>
                                                              {[<OverlappingSquaresIcon className={"w-4 h-4"} />, <span>
                                                                  {<Translation.O id={"euc6Ns"} />}
                                                                </span>]}
                                                            </button>}
                                                        </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                          {<button data-element-id={"archive-chat-button"} className={(0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")} onClick={() => onArchive(chat.id)}>
                                                              {[<SkillInstallationDialogSection1.f className={"w-4 h-4"} />, <span>
                                                                  {<Translation.O id={"B495Gs"} />}
                                                                </span>]}
                                                            </button>}
                                                        </HeadlessuiReact.d>]}
                                                    </ReactJsxRuntime.Fragment>, <HeadlessuiReact.d>
                                                    {<button data-element-id={"export-chat-button"} className={(0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")} onClick={() => onExport(chat.id)}>
                                                        {[<WidthHeightView18 className={"w-4 h-4"} />, <span>
                                                            {<Translation.O id={"GS-Mus"} />}
                                                          </span>]}
                                                      </button>}
                                                  </HeadlessuiReact.d>, showShareMenu ? <HeadlessuiReact.d>
                                                      {<button data-element-id={"share-chat-button"} className={(0, ChatUtilitiesApi.joinClassNames)("cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")} onClick={() => onOpenShareChatPopup(chat.id)}>
                                                          {[<ClockSearchAndUtilityIconsSection6.f className={"w-4 h-4"} />, <span>
                                                              {<Translation.O id={"Z8lGw6"} />}
                                                            </span>]}
                                                        </button>}
                                                    </HeadlessuiReact.d> : null]}
                                              </HeadlessuiReact.e>}
                                          </HeadlessuiReact5.I>]}
                                      </div>}
                                  </HeadlessuiReact.k>}
                              </div>}
                          </div>]}
                      </div>, thin ? null : <div className={"flex items-center justify-between gap-x-1.5"}>
                          {[chat.tags?.length ? <div className={"flex-1 w-full min-w-0 h-5"}>
                                {<div data-element-id={"chat-item-tags-list"} style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }} className={"flex items-center text-xs text-gray-400 font-normal space-x-1 overflow-x-auto"}>
                                    {chat.tags.map((e, t) => <React.Fragment key={e.id}>
                                        {<button data-element-id={"chat-item-tag-button"} data-element-key={e.id} onClick={t => {
                t.stopPropagation(), onSelectTag(e);
              }} style={{
                backgroundColor: (0, ChatUtilitiesApi.aF)(e.name)
              }} className={"cursor-default text-white text-xs px-1 py-[2px] rounded whitespace-nowrap hover:opacity-70"}>
                                            {e.name}
                                          </button>}
                                      </React.Fragment>)}
                                  </div>}
                              </div> : null, <div className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === z ? "text-white/70" : "text-slate-900/70 dark:text-white/70", "min-w-0 flex gap-x-0.5 items-center justify-between text-xs font-normal")}>
                              {[chat.tags?.length ? null : <div className={"truncate [unicode-bidi:plaintext]"}>
                                    {highlightedPreview || chat?.preview?.substring?.(0, 100) || <i>{<Translation.O id={"LU6cPE"} />}</i>}
                                  </div>, chat?.lastMessageCreatedAt && <span className={"flex gap-x-0.5 items-center justify-end"}>
                                    {[<span className={"text-xs leading-4"}>
                                        {"•"}
                                      </span>, <span>
                                        {(0, DateTimeFormattingApi.f)(new Date(chat.lastMessageCreatedAt), {
                format: "short"
              })}
                                      </span>]}
                                  </span>]}
                            </div>]}
                        </div>]}
                  </div>]}
              </div>;
}
