import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { OverlappingSquaresIcon } from "../../icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { useCopyTable } from "../TableViewerDialog.jsx";
import {
  VIEWER_BUTTON_CLASS,
  VIEWER_ICON_SIZE_CLASS,
} from "../AttachmentAndImageViewer.jsx";
import { useLingui, Trans } from "@lingui/react";
import {
  Transition,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
export function TableViewerDialogView({ children, onClose }) {
  let { _: _ } = useLingui(),
    tableRef = React.useRef(null),
    ref = React.useRef(false),
    { copied, copyTable } = useCopyTable(),
    [show, setShow] = React.useState(true),
    callback = React.useCallback(() => setShow(false), []);
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={callback} className="relative z-[90]">
        <DialogPanel
          data-element-id="table-viewer-dialog"
          transition={true}
          className="group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"
        >
          <Stack
            layout="row"
            noShrink
            align="center"
            gap="2"
            px="3"
            pb="2"
            className="pt-[calc(env(safe-area-inset-top)+0.5rem)]"
            gapSm="3"
            pxSm="4"
          >
            <DialogTitle className="min-w-0 flex-1 truncate px-1 text-sm font-medium">
              <Trans id="4hJhzz" />
            </DialogTitle>
            <Stack layout="row" noShrink align="center" gap="1">
              <button
                data-element-id="table-viewer-copy-button"
                type="button"
                onClick={() => copyTable(tableRef.current)}
                aria-label={_(
                  copied
                    ? {
                        id: "PiH3UR",
                      }
                    : {
                        id: "Q-T9qu",
                      },
                )}
                className={VIEWER_BUTTON_CLASS}
              >
                {copied ? (
                  <CheckIcon className={VIEWER_ICON_SIZE_CLASS} />
                ) : (
                  <OverlappingSquaresIcon className={VIEWER_ICON_SIZE_CLASS} />
                )}
              </button>
              <button
                data-element-id="table-viewer-close-button"
                type="button"
                onClick={callback}
                aria-label={_({
                  id: "f3PdaA",
                })}
                data-autofocus={true}
                className={VIEWER_BUTTON_CLASS}
              >
                <CloseIcon className={VIEWER_ICON_SIZE_CLASS} />
              </button>
            </Stack>
          </Stack>
          <div
            data-element-id="table-viewer-backdrop-panel"
            onPointerDown={(event) => {
              ref.current = event.target === event.currentTarget;
            }}
            onClick={(event) => {
              event.target === event.currentTarget && ref.current && callback();
            }}
            className="flex min-h-0 flex-1 p-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform duration-200 ease-out group-data-[closed]:scale-95 motion-reduce:duration-0 sm:p-6"
          >
            <div
              dir="auto"
              className="prose tm-table m-auto max-h-full max-w-full overflow-auto rounded-lg bg-white p-4 dark:prose-invert dark:bg-slate-900 sm:p-6"
            >
              <table ref={tableRef} className="my-0">
                {children}
              </table>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </Transition>
  );
}
