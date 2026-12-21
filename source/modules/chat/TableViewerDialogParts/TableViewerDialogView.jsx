import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { OverlappingSquaresIcon } from "../../icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { LinguiReact, d, HeadlessuiReact2, HeadlessuiReact, AttachmentAndImageViewerSection2, CheckIconApi, OverlappingSquaresIconApi, CloseIconApi } from "../TableViewerDialog.jsx";
import * as React from "react";
export function TableViewerDialogView({
  children,
  onClose
}) {
  let {
      _: l
    } = (0, LinguiReact.z)(),
    tableRef = (0, React.useRef)(null),
    u = (0, React.useRef)(false),
    {
      copied,
      copyTable
    } = d(),
    [show, setShow] = (0, React.useState)(true),
    S = (0, React.useCallback)(() => setShow(false), []);
  return <HeadlessuiReact2.I appear={true} show={show} afterLeave={onClose}>
      {<HeadlessuiReact.N onClose={S} className={"relative z-[90]"}>
          {<HeadlessuiReact.X data-element-id={"table-viewer-dialog"} transition={true} className={"group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"}>
              {[<div className={"flex shrink-0 items-center gap-2 px-3 pb-2 pt-[calc(env(safe-area-inset-top)+0.5rem)] sm:gap-3 sm:px-4"}>
                  {[<HeadlessuiReact.F className={"min-w-0 flex-1 truncate px-1 text-sm font-medium"}>
                      {<LinguiReact.O id={"4hJhzz"} />}
                    </HeadlessuiReact.F>, <div className={"flex shrink-0 items-center gap-1"}>
                      {[<button data-element-id={"table-viewer-copy-button"} type={"button"} onClick={() => copyTable(tableRef.current)} aria-label={l(copied ? {
              id: "PiH3UR"
            } : {
              id: "Q-T9qu"
            })} className={AttachmentAndImageViewerSection2.H}>
                          {copied ? <CheckIcon className={AttachmentAndImageViewerSection2.Q} /> : <OverlappingSquaresIcon className={AttachmentAndImageViewerSection2.Q} />}
                        </button>, <button data-element-id={"table-viewer-close-button"} type={"button"} onClick={S} aria-label={l({
              id: "f3PdaA"
            })} data-autofocus={true} className={AttachmentAndImageViewerSection2.H}>
                          {<CloseIcon className={AttachmentAndImageViewerSection2.Q} />}
                        </button>]}
                    </div>]}
                </div>, <div data-element-id={"table-viewer-backdrop-panel"} onPointerDown={e => {
          u.current = e.target === e.currentTarget;
        }} onClick={e => {
          e.target === e.currentTarget && u.current && S();
        }} className={"flex min-h-0 flex-1 p-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform duration-200 ease-out group-data-[closed]:scale-95 motion-reduce:duration-0 sm:p-6"}>
                  {<div dir={"auto"} className={"prose tm-table m-auto max-h-full max-w-full overflow-auto rounded-lg bg-white p-4 dark:prose-invert dark:bg-slate-900 sm:p-6"}>
                      {<table ref={tableRef} className={"my-0"}>
                          {children}
                        </table>}
                    </div>}
                </div>]}
            </HeadlessuiReact.X>}
        </HeadlessuiReact.N>}
    </HeadlessuiReact2.I>;
}
