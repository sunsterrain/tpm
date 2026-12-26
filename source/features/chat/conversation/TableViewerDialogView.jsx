import { Box } from "../../../shared/ui/Box.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { useCopyTable } from "./tableViewerDialogHelpers.ts";
import { useLingui, Trans } from "@lingui/react";
import { Transition, Dialog } from "@headlessui/react";
import { useCallback, useRef, useState } from "react";
import { Row } from "../../../shared/ui/Row.jsx";
import { FullScreenViewerPanel } from "../../../shared/ui/layout/FullScreenViewerPanel.jsx";
import { ViewerDialogHeader } from "../../../shared/ui/layout/ViewerDialogHeader.jsx";
import { ViewerDialogTitle } from "../../../shared/ui/text/ViewerDialogTitle.jsx";
import { TableDocument, TableViewerBackdropPanel } from "./TableViewerDialogViewElements.jsx";

export function TableViewerDialogView({ children, onClose }) {
  const { _ } = useLingui();
  const tableRef = useRef(null);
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
                onClick={() => copyTable(tableRef.current)}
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
