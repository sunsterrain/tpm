import {
  type ComponentProps,
  type ReactNode,
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import {
  DialogTitle,
  DialogPanel,
  Dialog,
  DialogBackdrop,
  TransitionChild,
  Transition,
} from "@headlessui/react";

import { ThemedButton } from "./ThemedButton.tsx";
import { useLingui } from "@lingui/react";
import Draggable from "react-draggable";
import { usePopupStack } from "./PopupStackContext.tsx";
import { DragHandleIcon } from "../icons/DragHandleIcon.tsx";

import { joinClassNames } from "../utils/joinClassNames.ts";

const FreezeView = ({ children, freeze }: { children: ReactNode; freeze: boolean }) => {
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

interface AppDialogProps {
  closeButtonText?: boolean;
  showCloseButton?: boolean;
  title?: ReactNode;
  position?: "top";
  open: any;
  setOpen: (value: false) => void;
  hideOverflow?: boolean;
  children: ReactNode;
  size?: "lg" | "3xl" | "xl" | "7xl" | "5xl" | "2xl" | "sm";
  customZ?: string;
  closeButtonClassName?: string;
  draggable?: boolean;
  transparentBackdrop?: boolean;
  padding?: boolean;
  "data-element-id": string;
  delayMount?: boolean;
}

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
}: AppDialogProps) {
  const { _: translate } = useLingui();
  const { openingPopupIDs, setOpeningPopupIDs } = usePopupStack();
  const id = useId();
  const [openDialogCount, setOpenDialogCount] = useState(0);
  const dialogPanelRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!open) {
      setOpenDialogCount(0);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      setOpeningPopupIDs((previousOpeningPopupIDs: string[]) => [...previousOpeningPopupIDs, id]);
    }
    return () => {
      setOpeningPopupIDs((previousOpeningPopupIDs: string[]) =>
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
            <DialogTitle
              className="text-gray-900 dark:text-white text-lg font-medium text-center leading-6"
              data-element-id="pop-up-modal-title"
              as="h3"
            >
              {title}
            </DialogTitle>
          ) : null}
          <div className="text-sm text-start text-gray-800 dark:text-white">{children}</div>
        </div>
        {showCloseButton ? (
          <div className="mt-5 sm:mt-6 text-end">
            <ThemedButton
              data-element-id="close-modal-button"
              type="button"
              theme="slate"
              className={joinClassNames(closeButtonClassName || "")}
              onClick={() => setOpen(false)}
            >
              {closeButtonText || translate("Close")}
            </ThemedButton>
          </div>
        ) : null}
      </DialogPanel>
    </TransitionChild>
  );
  return (
    <Transition show={open} as={Fragment as any} className="custom-theme">
      <Dialog
        as="div"
        data-element-id={dataElementID}
        className={joinClassNames("fixed inset-0 overflow-y-auto w-screen", customZ || "z-[70] ")}
        onClose={
          openingPopupIDs[openingPopupIDs.length - 1] === id
            ? (setOpen as (value: boolean) => void)
            : () => {}
        }
      >
        <TransitionChildSection
          className={`sm:block ${position === "top" ? "items-start" : "items-center"} ${position === "top" ? "pt-12" : "pt-4"}`}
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
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
            ​
          </span>
          <FreezeView freeze={!open}>
            {draggable ? (
              <Draggable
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
              </Draggable>
            ) : (
              dialogPanel
            )}
          </FreezeView>
        </TransitionChildSection>
      </Dialog>
    </Transition>
  );
}

function DialogCenteringFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="top-0 start-0 flex items-center justify-center w-full absolute text-center bg-gray-100 modal-handle h-6 cursor-move dark:bg-zinc-700"
      {...props}
    />
  );
}

function TransitionChildSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex justify-center text-center pb-20 px-4 sm:p-0 min-h-screen ${className ?? ""}`}
      {...props}
    />
  );
}
