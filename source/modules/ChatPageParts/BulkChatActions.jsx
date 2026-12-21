import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { ShuffleIcon } from "../icons/ShuffleIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { TextDirectionHookApi, ChatUtilitiesApi, HeadlessuiReact, ThemedButtonApi, Translation, ChevronDownIconApi, HeadlessuiReact5, CheckIconApi, CloseIconApi, ShuffleIconApi, Locale, EyeIconApi, EyeOffIconApi, ConfirmationButtonApi, TrashIconApi } from "../ChatPage.jsx";
import * as React from "react";
export function BulkChatActions({
  selectedCount,
  contentWidth,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
  onIncludeInContext,
  onExcludeFromContext,
  onDelete,
  onExit
}) {
  let {
    inlineStartPlace
  } = (0, TextDirectionHookApi.f)();
  return <div className={(0, ChatUtilitiesApi.joinClassNames)("z-30 transition-all duration-300 px-4")}>
      {<div className={(0, ChatUtilitiesApi.joinClassNames)("mx-auto w-full hide-when-print transition-all pt-2.5")} style={{
      maxWidth: contentWidth
    }}>
          {<div className={"flex items-center justify-between gap-4 pb-4"}>
              {[<div className={"flex items-center gap-2"}>
                  {<HeadlessuiReact.k as={"div"} className={"relative"}>
                      {[<HeadlessuiReact.b data-element-id={"chat-select-mode-selection-menu-button"} as={ThemedButton} theme={"transparent"} className={"truncate"}>
                          {[<Translation.O id={"6XtCKk"} values={{
                selectedCount
              }} />, <ChevronDownIcon className={"w-4 h-4"} />]}
                        </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                          {<HeadlessuiReact.e data-element-id={"chat-select-mode-selection-menu"} anchor={"top start"} className={"z-50 -mt-2 w-48 rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-1 ring-black/5 dark:ring-white/[15%] focus:outline-none p-1"}>
                              {[<HeadlessuiReact.d>
                                  {({
                    focus
                  }) => <button data-element-id={"chat-select-mode-select-all-menu-item"} onClick={onSelectAll} className={(0, ChatUtilitiesApi.joinClassNames)(focus ? "bg-slate-900/20 dark:bg-white/20" : "text-slate-900 dark:text-white", "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm")}>
                                      {[<CheckIcon className={"w-4 h-4"} />, <Translation.O id={"wgNoIs"} />]}
                                    </button>}
                                </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                  {({
                    focus
                  }) => <button data-element-id={"chat-select-mode-deselect-all-menu-item"} onClick={onDeselectAll} className={(0, ChatUtilitiesApi.joinClassNames)(focus ? "bg-slate-900/20 dark:bg-white/20" : "text-slate-900 dark:text-white", "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm")}>
                                      {[<CloseIcon className={"w-4 h-4"} />, <Translation.O id={"U-R4tW"} />]}
                                    </button>}
                                </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                  {({
                    focus
                  }) => <button data-element-id={"chat-select-mode-invert-menu-item"} onClick={onInvertSelections} className={(0, ChatUtilitiesApi.joinClassNames)(focus ? "bg-slate-900/20 dark:bg-white/20" : "text-slate-900 dark:text-white", "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm")}>
                                      {[<ShuffleIcon className={"w-4 h-4"} />, <Translation.O id={"IikikE"} />]}
                                    </button>}
                                </HeadlessuiReact.d>]}
                            </HeadlessuiReact.e>}
                        </HeadlessuiReact5.I>]}
                    </HeadlessuiReact.k>}
                </div>, <div className={"flex items-center gap-2"}>
                  {[<HeadlessuiReact.k as={"div"} className={"relative"}>
                      {[<HeadlessuiReact.b data-element-id={"chat-select-mode-bulk-menu-button"} as={ThemedButton} theme={"slate"} className={(0, ChatUtilitiesApi.joinClassNames)(0 === selectedCount ? "opacity-50 cursor-not-allowed" : "", "truncate")} disabled={0 === selectedCount}>
                          {[<span className={"hidden sm:inline"}>
                              {<Translation.O id={"PwAfFX"} />}
                            </span>, <span className={"sm:hidden"}>
                              {<Translation.O id={"r1LXoG"} />}
                            </span>, <ChevronDownIcon className={"w-4 h-4"} />]}
                        </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                          {<HeadlessuiReact.e data-element-id={"chat-select-mode-bulk-menu"} anchor={"top end"} className={"z-50 -mt-2 w-48 rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-1 ring-black/5 dark:ring-white/[15%] focus:outline-none p-1"}>
                              {[<HeadlessuiReact.d>
                                  {({
                    focus
                  }) => <button data-element-id={"chat-select-mode-include-menu-item"} onClick={onIncludeInContext} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                    id: "Pp3b0e"
                  })} data-tooltip-place={inlineStartPlace} className={(0, ChatUtilitiesApi.joinClassNames)(focus ? "bg-slate-900/20 dark:bg-white/20" : "text-slate-900 dark:text-white", "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm")}>
                                      {[<EyeIcon className={"w-4 h-4"} />, <Translation.O id={"8W_ZNi"} />]}
                                    </button>}
                                </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                  {({
                    focus
                  }) => <button data-element-id={"chat-select-mode-exclude-menu-item"} onClick={onExcludeFromContext} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                    id: "9vsDNo"
                  })} data-tooltip-place={inlineStartPlace} className={(0, ChatUtilitiesApi.joinClassNames)(focus ? "bg-slate-900/20 dark:bg-white/20" : "text-slate-900 dark:text-white", "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm")}>
                                      {[<EyeOffIcon className={"w-4 h-4"} />, <Translation.O id={"9q4vMl"} />]}
                                    </button>}
                                </HeadlessuiReact.d>, <div className={""}>
                                  {<ConfirmationButton data-element-id={"chat-select-mode-delete-menu-item"} onConfirmed={onDelete} className={(0, ChatUtilitiesApi.joinClassNames)("text-red-600 dark:text-red-400 hover:bg-red-500/20 dark:hover:bg-red-500/20", "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm")} confirmText={() => <span className={"font-semibold"}>
                                          {<Translation.O id={"Aqw8Kb"} />}
                                        </span>}>
                                      {[<TrashIcon className={"w-4 h-4"} />, <Translation.O id={"cnGeoo"} />]}
                                    </ConfirmationButton>}
                                </div>]}
                            </HeadlessuiReact.e>}
                        </HeadlessuiReact5.I>]}
                    </HeadlessuiReact.k>, <ThemedButton data-element-id={"chat-select-mode-exit-button"} onClick={onExit} theme={"transparent"} className={"truncate"}>
                      {[<CloseIcon className={"w-4 h-4"} />, <Translation.O id={"ydzS9x"} />]}
                    </ThemedButton>]}
                </div>]}
            </div>}
        </div>}
    </div>;
}
