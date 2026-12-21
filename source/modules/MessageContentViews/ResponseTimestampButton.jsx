import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { EditChatAndExternalLinkIcons } from "../icons/EditChatAndExternalLinkIcons.jsx";
export function renderResponseTimestampButton({
  HeadlessuiReact,
  J,
  ChatUtilitiesApi,
  showTimestamp,
  message,
  ReactTooltip,
  LinguiReact,
  ei,
  el,
  pinMessageToUrl,
  ReactJsxRuntime,
  EditChatAndExternalLinkIconsApi,
  chatFeatures,
  showRegenerate,
  onlyShowActions,
  onRegenerateMessage,
  ChatStorageSection12,
  showEdit,
  editDisabled,
  onEditMessage,
  index,
  EditPencilIconApi,
  showCopy,
  ee,
  textContent,
  et,
  OverlappingSquaresIconApi,
  ea,
  MoreVerticalIconApi,
  HeadlessuiReact2,
  React,
  inlineStartPlace
}) {
  return <HeadlessuiReact.k as={"div"}>
        {({
      open,
      close
    }) => <div role={"group"} aria-label={J({
      id: "-nYs0G"
    })} className={(0, ChatUtilitiesApi.joinClassNames)("dark:bg-slate-950 px-1 py-1 bg-white rounded-[9px] shadow z-10", "absolute -bottom-6 end-2 items-center justify-center gap-1 flex opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto", open && "!opacity-100 !pointer-events-auto")}>
            {[showTimestamp && (message.createdAt || message.updatedAt) && <div className={"ps-2.5 h-full flex items-center me-1.5 text-center text-slate-600 dark:text-slate-400 text-xs font-normal leading-none"}>
                  {[<ReactTooltip.f anchorSelect={`#message-timestamp-${message.uuid}`} place={"top"} style={{
          zIndex: 1e3
        }}>
                      {<div className={"text-xs text-start"}>
                          {[message.createdAt && <div>
                                {<LinguiReact.O id={"SgsNps"} values={{
                sentAt: ei
              }} />}
                              </div>, message.updatedAt && <div>
                                {<LinguiReact.O id={"F0M4Lo"} values={{
                editedAt: el
              }} />}
                              </div>]}
                        </div>}
                    </ReactTooltip.f>, <button data-element-id={"response-timestamp-button"} id={`message-timestamp-${message.uuid}`} className={"h-full flex items-center"} onClick={pinMessageToUrl}>
                      {message.updatedAt ? <ReactJsxRuntime.Fragment>
                          {[<EditChatAndExternalLinkIcons className={"me-0.5 h-3 w-3"} />, (0, ChatUtilitiesApi.formatLocalizedDate)(new Date(message.updatedAt), "HH:mm")]}
                        </ReactJsxRuntime.Fragment> : (0, ChatUtilitiesApi.formatLocalizedDate)(new Date(message.createdAt), "HH:mm")}
                    </button>]}
                </div>, (0, ChatUtilitiesApi.isChatFeatureEnabled)("actionButtons.regenerate", chatFeatures) && showRegenerate && onlyShowActions.includes("regenerate") ? <button type={"button"} aria-label={J({
        id: "MGQhyW"
      })} data-element-id={"regenerate-message-button"} data-tooltip-id={"global"} data-tooltip-content={J({
        id: "6exX-8"
      })} data-tooltip-place={"top"} onClick={() => {
        onRegenerateMessage?.(message);
      }} className={"group/canvas-btn relative w-9 h-9 rounded-lg text-slate-900 dark:text-white enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25 transition-all flex overflow-hidden items-center justify-center disabled:opacity-30"}>
                  {<ChatStorageSection12.f className={"w-5 h-5 shrink-0"} />}
                </button> : null, (0, ChatUtilitiesApi.isChatFeatureEnabled)("messageActions.edit", chatFeatures) && showEdit && onlyShowActions.includes("edit") ? <button aria-label={J({
        id: "QjH-ZX"
      })} data-element-id={"edit-message-button"} data-tooltip-id={"global"} data-tooltip-content={editDisabled ? J({
        id: "SEDPsr"
      }) : J({
        id: "ePK91l"
      })} data-tooltip-place={"top"} onClick={() => onEditMessage(index)} disabled={editDisabled} className={"w-9 h-9 rounded-lg text-slate-900 dark:text-white enabled:hover:bg-slate-900/20  enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25 transition-all flex overflow-hidden items-center justify-center disabled:opacity-30"}>
                  {<EditPencilIcon className={"w-5 h-5 shrink-0"} />}
                </button> : null, (0, ChatUtilitiesApi.isChatFeatureEnabled)("messageActions.copy", chatFeatures) && showCopy && onlyShowActions.includes("copy") ? <button aria-label={ee ? J({
        id: "oXMJEz"
      }) : J({
        id: "kPOw9O"
      })} data-element-id={"copy-message-button"} data-tooltip-id={"global"} data-tooltip-content={J({
        id: "he3ygx"
      })} data-tooltip-place={"top"} onClick={() => {
        textContent && navigator.clipboard.writeText(textContent), et(true);
      }} className={(0, ChatUtilitiesApi.joinClassNames)(ee ? "w-fit px-2" : "w-9", "gap-1.5 h-9 rounded-lg text-sm text-slate-900 dark:text-white hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 transition-all flex overflow-hidden items-center justify-center")}>
                  {[<OverlappingSquaresIcon className={"w-5 h-5 shrink-0"} />, ee ? <span>{<LinguiReact.O id={"PiH3UR"} />}</span> : null]}
                </button> : null, ea.length > 0 && <HeadlessuiReact.b aria-label={J({
        id: "3x-XhI"
      })} data-element-id={"more-actions-menu-button"} className={"w-9 h-9 rounded-lg text-slate-900 dark:text-white hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 transition-all flex overflow-hidden items-center justify-center"}>
                  {<MoreVerticalIcon className={"w-5 h-5 shrink-0"} />}
                </HeadlessuiReact.b>, <HeadlessuiReact2.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"opacity-0"} beforeLeave={() => {
        document.querySelector("html").style.overflow = "hidden";
      }} afterLeave={() => {
        document.querySelector("html").style.overflow = "auto";
      }}>
                {<HeadlessuiReact.e data-element-id={"response-more-menu"} anchor={{
          to: "bottom end"
        }} className={"absolute z-50 mt-2 pb-4 focus:outline-none !overflow-visible"}>
                    {<div className={"px-2 py-2 rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-md ring-1 ring-black/5 dark:ring-white/[15%] "}>
                        {ea.map(e => <HeadlessuiReact.d key={e.id}>
                            {({
                focus
              }) => <button data-element-id={"response-more-menu-item"} data-element-key={e.id} onClickCapture={t => {
                e.onClick(t), e.closeOnClick && close();
              }} data-tooltip-id={e.tooltip ? "global" : void 0} data-tooltip-content={e.tooltip} data-tooltip-place={inlineStartPlace} className={(0, ChatUtilitiesApi.joinClassNames)(e.className, focus ? "bg-slate-900/20 dark:bg-white/20" : "text-slate-900 dark:text-white active:bg-slate-900/25 dark:active:bg-white/25", "antialiased group min-w-[90px] flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-lg px-2 py-2 text-sm")}>
                                {[<e.Icon className={(0, ChatUtilitiesApi.joinClassNames)("w-4 h-4")} />, <span>{e.label}</span>]}
                              </button>}
                          </HeadlessuiReact.d>)}
                      </div>}
                  </HeadlessuiReact.e>}
              </HeadlessuiReact2.I>]}
          </div>}
      </HeadlessuiReact.k>;
}
