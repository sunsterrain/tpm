import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useCopyTable } from "./tableViewerDialogHelpers.ts";
import { useLingui, Trans } from "@lingui/react";
import { Transition, Dialog } from "@headlessui/react";
import { useCallback, useRef, useState } from "react";
import { Row } from "../../../shared/ui/Row.tsx";
import { FullScreenViewerPanel } from "../../../shared/ui/layout/FullScreenViewerPanel.tsx";
import { ViewerDialogHeader } from "../../../shared/ui/layout/ViewerDialogHeader.tsx";
import { ViewerDialogTitle } from "../../../shared/ui/text/ViewerDialogTitle.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

function TableViewerBackdropPanel(props: StackProps) {
  return (
    <Stack
      layout="row"
      grow
      padding="2"
      paddingSm="6"
      minHeightZero
      duration="200"
      className="pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform ease-out group-data-[closed]:scale-95 motion-reduce:duration-0"
      {...props}
    />
  );
}

function TableDocument(props: StackProps) {
  return (
    <Box
      prose="full"
      padding="4"
      rounded="lg"
      paddingSm="6"
      overflow="auto"
      fill="white"
      maxWidth="full"
      className="tm-table m-auto max-h-full dark:bg-slate-900"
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
  const { _ } = useLingui();
  const tableRef = useRef<HTMLElement | null>(null);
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
              <Trans id="4hJhzz" /* Table */ />
            </ViewerDialogTitle>
            <Row noShrink gap="1">
              <Button
                data-element-id="table-viewer-copy-button"
                type="button"
                onClick={() => copyTable(tableRef.current!)}
                aria-label={_(
                  copied
                    ? {
                        id: "PiH3UR" /* Copied! */,
                      }
                    : {
                        id: "Q-T9qu" /* Copy table */,
                      },
                )}
                layout="rowCenter"
                box="9"
                rounded="full"
                transition="colors"
                noShrink
                ring
                tone="white/90"
                outlineColor="white"
                outlineWidth="2"
                hoverFill="white/15"
                disabledFill="hoverClear"
                disabledOpacity="40"
                activeFill="white/25"
              >
                {copied ? <CheckIcon size="18px" /> : <OverlappingSquaresIcon size="18px" />}
              </Button>
              <Button
                data-element-id="table-viewer-close-button"
                type="button"
                onClick={handleDialogClose}
                aria-label={_({
                  id: "f3PdaA" /* Close table viewer */,
                })}
                data-autofocus={true}
                layout="rowCenter"
                box="9"
                rounded="full"
                transition="colors"
                noShrink
                ring
                tone="white/90"
                outlineColor="white"
                outlineWidth="2"
                hoverFill="white/15"
                disabledFill="hoverClear"
                disabledOpacity="40"
                activeFill="white/25"
              >
                <CloseIcon size="18px" />
              </Button>
            </Row>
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
              <Box as="table" ref={tableRef} my="0">
                {children}
              </Box>
            </TableDocument>
          </TableViewerBackdropPanel>
        </FullScreenViewerPanel>
      </Dialog>
    </Transition>
  );
}
