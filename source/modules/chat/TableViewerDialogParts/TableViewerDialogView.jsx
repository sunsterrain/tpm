import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { OverlappingSquaresIcon } from "../../icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { useCopyTable } from "../TableViewerDialog.jsx";
import {
  VIEWER_BUTTON_CLASS,
  VIEWER_ICON_SIZE_CLASS,
} from "../AttachmentAndImageViewer.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Transition, Dialog, DialogPanel } from "@headlessui/react";
import { useCallback, useRef, useState } from "react";
import { Row } from "../../components/ui/Row.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { DialogTitleText } from "../../components/ui/DialogTitleText.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
export function TableViewerDialogView({ children, onClose }) {
  const { _ } = useLingui();
  const tableRef = useRef(null);
  const ref = useRef(false);
  const { copied, copyTable } = useCopyTable();
  const [show, setShow] = useState(true);
  const handleDialogClose = useCallback(() => setShow(false), []);
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={handleDialogClose} className="relative z-[90]">
        <DialogPanel
          data-element-id="table-viewer-dialog"
          transition={true}
          className="group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"
        >
          <Row
            noShrink
            gap="2"
            px="3"
            pb="2"
            className="pt-[calc(env(safe-area-inset-top)+0.5rem)]"
            gapSm="3"
            pxSm="4"
          >
            <DialogTitleText
              scale="sm"
              weight="medium"
              truncate
              px="1"
              minZero
              grow
            >
              <Trans id="4hJhzz" /* Table */ />
            </DialogTitleText>
            <Row noShrink gap="1">
              <button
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
                onClick={handleDialogClose}
                aria-label={_({
                  id: "f3PdaA" /* Close table viewer */,
                })}
                data-autofocus={true}
                className={VIEWER_BUTTON_CLASS}
              >
                <CloseIcon className={VIEWER_ICON_SIZE_CLASS} />
              </button>
            </Row>
          </Row>
          <Stack
            data-element-id="table-viewer-backdrop-panel"
            onPointerDown={(event) => {
              ref.current = event.target === event.currentTarget;
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget && ref.current) {
                handleDialogClose();
              }
            }}
            layout="row"
            grow
            padding="2"
            paddingSm="6"
            minHeightZero
            duration="200"
            className="pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform ease-out group-data-[closed]:scale-95 motion-reduce:duration-0"
          >
            <Box
              dir="auto"
              prose="full"
              padding="4"
              rounded="lg"
              paddingSm="6"
              overflow="auto"
              fill="white"
              maxWidth="full"
              className="tm-table m-auto max-h-full dark:bg-slate-900"
            >
              <table ref={tableRef} className="my-0">
                {children}
              </table>
            </Box>
          </Stack>
        </DialogPanel>
      </Dialog>
    </Transition>
  );
}
