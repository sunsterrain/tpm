import { type ComponentProps, type ReactNode, useCallback, useRef, useState } from "react";

import { Button } from "../../../shared/ui/Button.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useCopyTable } from "./tableViewerDialogHelpers.ts";
import { useLingui, Trans } from "@lingui/react";
import { Transition, Dialog } from "@headlessui/react";

import { FullScreenViewerPanel } from "../../../shared/ui/layout/FullScreenViewerPanel.tsx";
import { ViewerDialogHeader } from "../../../shared/ui/layout/ViewerDialogHeader.tsx";
import { ViewerDialogTitle } from "../../../shared/ui/text/ViewerDialogTitle.tsx";

function TableViewerBackdropPanel(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-1 p-2 sm:p-6 min-h-0 duration-200 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform ease-out group-data-[closed]:scale-95 motion-reduce:duration-0"
      {...props}
    />
  );
}

function TableDocument(props: ComponentProps<"div">) {
  return (
    <div
      className="prose dark:prose-invert p-4 rounded-lg sm:p-6 overflow-auto bg-white max-w-full tm-table m-auto max-h-full dark:bg-slate-900"
      {...props}
    />
  );
}

export function TableViewerDialogView({
  children,
  onClose,
}: {
  children: ReactNode;
  onClose: () => void;
}) {
  const { _: translate } = useLingui();
  const tableRef = useRef<HTMLTableElement | null>(null);
  const isBackdropPressRef = useRef(false);
  const { copied, copyTable } = useCopyTable();
  const [show, setShow] = useState(true);
  const handleDialogClose = useCallback(() => setShow(false), []);
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={handleDialogClose} className="relative z-[90]">
        <FullScreenViewerPanel data-element-id="table-viewer-dialog" transition={true}>
          <ViewerDialogHeader>
            <ViewerDialogTitle>
              <Trans id="Table" />
            </ViewerDialogTitle>
            <div className="flex items-center shrink-0 gap-1">
              <Button
                data-element-id="table-viewer-copy-button"
                type="button"
                onClick={() => copyTable(tableRef.current!)}
                aria-label={translate(
                  copied
                    ? {
                        id: "Copied!",
                      }
                    : {
                        id: "Copy table",
                      },
                )}
                className="flex items-center justify-center h-9 w-9 rounded-full transition-colors shrink-0 focus-visible:outline text-white/90 focus-visible:outline-white focus-visible:outline-2 hover:bg-white/15 disabled:hover:bg-transparent disabled:opacity-40 active:bg-white/25"
              >
                {copied ? (
                  <CheckIcon className="w-[18px] h-[18px]" />
                ) : (
                  <OverlappingSquaresIcon className="w-[18px] h-[18px]" />
                )}
              </Button>
              <Button
                data-element-id="table-viewer-close-button"
                type="button"
                onClick={handleDialogClose}
                aria-label={translate("Close table viewer")}
                data-autofocus={true}
                className="flex items-center justify-center h-9 w-9 rounded-full transition-colors shrink-0 focus-visible:outline text-white/90 focus-visible:outline-white focus-visible:outline-2 hover:bg-white/15 disabled:hover:bg-transparent disabled:opacity-40 active:bg-white/25"
              >
                <CloseIcon className="w-[18px] h-[18px]" />
              </Button>
            </div>
          </ViewerDialogHeader>
          <TableViewerBackdropPanel
            data-element-id="table-viewer-backdrop-panel"
            onPointerDown={(event) => {
              isBackdropPressRef.current = event.target === event.currentTarget;
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget && isBackdropPressRef.current) {
                handleDialogClose();
              }
            }}
          >
            <TableDocument dir="auto">
              <table ref={tableRef} className="my-0">
                {children}
              </table>
            </TableDocument>
          </TableViewerBackdropPanel>
        </FullScreenViewerPanel>
      </Dialog>
    </Transition>
  );
}
