import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ChatRuntimeContextApi, HeadlessuiReact, Translation, ChevronDownIconApi, HeadlessuiReact5, EditPencilIconApi, ChatUtilitiesApi, ClockSearchAndUtilityIconsSection6, WidthHeightView18, ConfirmationButtonApi, TrashIconApi } from "../ChatPage.jsx";
import * as React from "react";
export function ChatTitleMenuContainerView({
  chatTitle,
  onEditChatTitle,
  onDeleteChat,
  onShareChat,
  onExportChat
}) {
  let i = (0, ChatRuntimeContextApi.s)(),
    r = i.serverHostConfig?.chatFeatures;
  return <HeadlessuiReact.k as={"div"} data-element-id={"chat-title-menu-container"} className={"relative"}>
      {[<HeadlessuiReact.b data-element-id={"chat-title-menu-button"} className={"dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/10 active:bg-slate-900/15 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 cursor-default inline-flex items-center justify-center p-2 rounded-lg transition-colors"}>
          {[<span className={"dark:text-white text-slate-900 text-sm truncate max-w-[200px] [unicode-bidi:plaintext]"}>
              {chatTitle || <i className={"text-gray-500"}>
                  {<Translation.O id={"hIQkLb"} />}
                </i>}
            </span>, <ChevronDownIcon className={"dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0"} aria-hidden={"true"} />]}
        </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
          {<HeadlessuiReact.e data-element-id={"chat-title-menu"} anchor={"bottom start"} className={"flex flex-col justify-center w-52 mt-1 z-50 mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] absolute top-full rounded-xl bg-white shadow-lg focus:outline-none"}>
              {[<HeadlessuiReact.d>
                  {<button data-element-id={"chat-title-edit-menu-item"} onClick={() => {
            onEditChatTitle?.();
          }} className={"text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"}>
                      {[<EditPencilIcon className={"w-[18px] h-[18px]"} />, <span>{<Translation.O id={"ZBdbv9"} />}</span>]}
                    </button>}
                </HeadlessuiReact.d>, (0, ChatUtilitiesApi.isChatFeatureEnabled)("actionButtons.share", r) ? <HeadlessuiReact.d>
                    {<button data-element-id={"chat-title-share-menu-item"} onClick={() => {
            onShareChat?.();
          }} className={"text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"}>
                        {[<ClockSearchAndUtilityIconsSection6.f className={"w-[18px] h-[18px]"} />, <span>{<Translation.O id={"Z8lGw6"} />}</span>]}
                      </button>}
                  </HeadlessuiReact.d> : null, <HeadlessuiReact.d>
                  {<button data-element-id={"chat-title-export-menu-item"} onClick={() => {
            onExportChat?.();
          }} className={"text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"}>
                      {[<WidthHeightView18 className={"w-[18px] h-[18px]"} />, <span>{<Translation.O id={"GS-Mus"} />}</span>]}
                    </button>}
                </HeadlessuiReact.d>, <div className={"my-2 border-t border-slate-200 dark:border-slate-700"} />, <HeadlessuiReact.d as={"div"}>
                  {<ConfirmationButton data-element-id={"chat-title-delete-menu-item"} onConfirmed={e => {
            onDeleteChat?.();
          }} className={"text-red-600 dark:text-red-400 text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"} confirmText={() => <span>{<Translation.O id={"Aqw8Kb"} />}</span>}>
                      {[<TrashIcon className={"w-[18px] h-[18px]"} />, <span>{<Translation.O id={"cnGeoo"} />}</span>]}
                    </ConfirmationButton>}
                </HeadlessuiReact.d>]}
            </HeadlessuiReact.e>}
        </HeadlessuiReact5.I>]}
    </HeadlessuiReact.k>;
}
