import { Text } from "./Text.jsx";
import { ThemedButton } from "./ThemedButton.jsx";
import { useLingui } from "@lingui/react";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import {
  DialogPanel,
  Dialog,
  DialogBackdrop,
  TransitionChild,
  Transition,
} from "@headlessui/react";
import * as ReactDraggable from "react-draggable";
import { usePopupStack } from "./PopupStackContext.jsx";
import { DragHandleIcon } from "../icons/DragHandleIcon.jsx";
import { Stack } from "./Stack.jsx";
import { joinClassNames } from "../utils/joinClassNames.ts";
import {
  DialogBodyText,
  DialogCenteringFrame,
  PopUpModalTitleDialog,
  TransitionChildSection,
} from "./DialogElements.jsx";

const FreezeView = ({ children, freeze }) => {
  const childrenRef = useRef(children);
  if (!freeze) {
    childrenRef.current = children;
  }
  return <>{freeze ? childrenRef.current : children}</>;
};

/** Widest a dialog grows on screens larger than a phone. */
const DIALOG_WIDTH_CLASS_NAMES = {
  sm: "sm:max-w-sm",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  "2xl": "sm:max-w-2xl",
  "3xl": "sm:max-w-3xl",
  "5xl": "sm:max-w-5xl",
  "7xl": "sm:max-w-7xl",
};

export function AppDialog({
  closeButtonText,
  showCloseButton = true,
  title,
  position,
  open,
  setOpen,
  hideOverflow = true,
  children,
  size = "sm",
  customZ,
  closeButtonClassName,
  draggable = false,
  transparentBackdrop,
  padding = true,
  "data-element-id": dataElementID,
}) {
  const { _: translate } = useLingui();
  const { openingPopupIDs, setOpeningPopupIDs } = usePopupStack();
  const id = useId();
  const [openDialogCount, setOpenDialogCount] = useState(0);
  const dialogPanelRef = useRef(null);
  useEffect(() => {
    if (!open) {
      setOpenDialogCount(0);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      setOpeningPopupIDs((previousOpeningPopupIDs) => [...previousOpeningPopupIDs, id]);
    }
    return () => {
      setOpeningPopupIDs((previousOpeningPopupIDs) =>
        previousOpeningPopupIDs.includes(id)
          ? previousOpeningPopupIDs.filter(
              (previousOpeningPopupID) => previousOpeningPopupID !== id,
            )
          : previousOpeningPopupIDs,
      );
    };
  }, [open, id, setOpeningPopupIDs]);
  const dialogPanel = (
    <TransitionChild
      as={Fragment}
      enter="ease-out duration-300"
      enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
      enterTo="opacity-100 translate-y-0 sm:scale-100"
      leave="ease-in duration-200"
      leaveFrom="opacity-100 translate-y-0 sm:scale-100"
      leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
    >
      <DialogPanel
        ref={dialogPanelRef}
        data-element-id="pop-up-modal"
        className={joinClassNames(
          "inline-block w-full align-bottom bg-white dark:bg-zinc-950 rounded-3xl text-start  shadow-xl transform transition-all sm:my-8",
          position === "top" ? " sm:align-top" : " sm:align-middle",
          hideOverflow ? "overflow-hidden" : "",
          padding ? " sm:p-6 p-4" : "",
          DIALOG_WIDTH_CLASS_NAMES[size],
        )}
      >
        {draggable ? (
          <DialogCenteringFrame>
            <DragHandleIcon className="w-5 h-5 text-gray-500" />
          </DialogCenteringFrame>
        ) : null}
        <div>
          {title ? (
            <PopUpModalTitleDialog data-element-id="pop-up-modal-title" as="h3">
              {title}
            </PopUpModalTitleDialog>
          ) : null}
          <DialogBodyText>{children}</DialogBodyText>
        </div>
        {showCloseButton ? (
          <Stack mt="5" mtSm="6" textAlign="end">
            <ThemedButton
              data-element-id="close-modal-button"
              type="button"
              theme="slate"
              className={joinClassNames(closeButtonClassName || "")}
              onClick={() => setOpen(false)}
            >
              {closeButtonText ||
                translate({
                  id: "yz7wBu" /* Close */,
                })}
            </ThemedButton>
          </Stack>
        ) : null}
      </DialogPanel>
    </TransitionChild>
  );
  return (
    <Transition show={open} as={Fragment} className="custom-theme">
      <Dialog
        as="div"
        data-element-id={dataElementID}
        className={joinClassNames("fixed inset-0 overflow-y-auto w-screen", customZ || "z-[70] ")}
        onClose={openingPopupIDs[openingPopupIDs.length - 1] === id ? setOpen : () => {}}
      >
        <TransitionChildSection
          displaySm="block"
          align={position === "top" ? "start" : "center"}
          pt={position === "top" ? "12" : "4"}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <DialogBackdrop
              className={joinClassNames(
                "fixed inset-0 bg-gray-800 transition-all",
                transparentBackdrop
                  ? "bg-opacity-0"
                  : draggable && openDialogCount
                    ? " bg-opacity-10"
                    : " bg-opacity-75",
              )}
            />
          </TransitionChild>
          <Text hidden from="inline-block" verticalSm="middle" hSm="screen" aria-hidden="true">
            ​
          </Text>
          <FreezeView freeze={!open}>
            {draggable ? (
              <ReactDraggable.default
                nodeRef={dialogPanelRef}
                handle=".modal-handle"
                onStart={() => {
                  setOpenDialogCount((previousCount) => previousCount + 1);
                }}
                onStop={() => {
                  setOpenDialogCount((previousCount) => previousCount - 1);
                }}
              >
                {dialogPanel}
              </ReactDraggable.default>
            ) : (
              dialogPanel
            )}
          </FreezeView>
        </TransitionChildSection>
      </Dialog>
    </Transition>
  );
}
