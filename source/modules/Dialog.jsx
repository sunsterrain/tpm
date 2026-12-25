import { ThemedButton } from "./ui/ThemedButton.jsx";
import { useLingui } from "@lingui/react";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { GenIcon } from "react-icons";
import {
  DialogPanel,
  Dialog,
  DialogBackdrop,
  TransitionChild,
  Transition,
} from "@headlessui/react";
import * as ReactDraggable from "react-draggable";
import { usePopupStack } from "./state/PopupStackContext.jsx";
import { DialogView } from "./DialogParts/DialogView.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { joinClassNames } from "./ui/joinClassNames.jsx";
import { Box } from "./components/ui/Box.jsx";
import { DialogTitleText } from "./components/ui/DialogTitleText.jsx";
function DevicesIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
    },
    child: [
      {
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z",
        },
        child: [],
      },
    ],
  })(props);
}
function DownloadIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
    },
    child: [
      {
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z",
        },
        child: [],
      },
    ],
  })(props);
}
function FeedbackIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
    },
    child: [
      {
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z",
        },
        child: [],
      },
    ],
  })(props);
}
function InstallDesktopIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
    },
    child: [
      {
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M20 17H4V5h8V3H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h4v2h8v-2h4c1.1 0 2-.9 2-2v-3h-2v3z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "m17 14 5-5-1.41-1.41L18 10.17V3h-2v7.17l-2.59-2.58L12 9z",
        },
        child: [],
      },
    ],
  })(props);
}
function MoreVerticalIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
    },
    child: [
      {
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0V0z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
        },
        child: [],
      },
    ],
  })(props);
}
const FreezeView = ({ children, freeze }) => {
  const childrenRef = useRef(children);
  if (!freeze) {
    childrenRef.current = children;
  }
  return <>{freeze ? childrenRef.current : children}</>;
};
function AppDialog({
  closeButtonText,
  showCloseButton = true,
  title,
  position,
  open,
  setOpen,
  hideOverflow = true,
  children,
  wide,
  wide2,
  wide3,
  max,
  max2,
  max3,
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
  const [count, setCount] = useState(0);
  const dialogPanelRef = useRef(null);
  useEffect(() => {
    if (!open) {
      setCount(0);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      setOpeningPopupIDs((previousOpeningPopupIDs) => [
        ...previousOpeningPopupIDs,
        id,
      ]);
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
  const _ = (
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
          wide
            ? " sm:max-w-lg"
            : wide2
              ? "sm:max-w-xl"
              : wide3
                ? "sm:max-w-2xl"
                : max
                  ? "sm:max-w-3xl"
                  : max2
                    ? "sm:max-w-5xl"
                    : max3
                      ? "sm:max-w-7xl"
                      : " sm:max-w-sm",
        )}
      >
        {draggable ? (
          <Stack
            edges="topStart"
            layout="row"
            align="center"
            justify="center"
            fullWidth
            position="absolute"
            textAlign="center"
            fill="grayMist"
            className="modal-handle h-6 cursor-move dark:bg-zinc-700"
          >
            <DialogView className="w-5 h-5 text-gray-500" />
          </Stack>
        ) : null}
        <div>
          {title ? (
            <DialogTitleText
              data-element-id="pop-up-modal-title"
              as="h3"
              tone="grayStrong"
              scale="lg"
              weight="medium"
              layout="center"
              leading="6"
            >
              {title}
            </DialogTitleText>
          ) : null}
          <Box
            textSize="sm"
            textAlign="start"
            className="text-gray-800 dark:text-white"
          >
            {children}
          </Box>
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
        className={joinClassNames(
          "fixed inset-0 overflow-y-auto w-screen",
          customZ || "z-[70] ",
        )}
        onClose={
          openingPopupIDs[openingPopupIDs.length - 1] === id
            ? setOpen
            : () => {}
        }
      >
        <Stack
          layout="row"
          justify="center"
          textAlign="center"
          pb="20"
          px="4"
          paddingSm="0"
          minScreen
          className={joinClassNames(
            "sm:block",
            position === "top" ? "items-start pt-12" : "items-center pt-4",
          )}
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
                  : draggable && count
                    ? " bg-opacity-10"
                    : " bg-opacity-75",
              )}
            />
          </TransitionChild>
          <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true"
          >
            ​
          </span>
          <FreezeView freeze={!open}>
            {draggable ? (
              <ReactDraggable.default
                nodeRef={dialogPanelRef}
                handle=".modal-handle"
                onStart={() => {
                  setCount((previousCount) => previousCount + 1);
                }}
                onStop={() => {
                  setCount((previousCount) => previousCount - 1);
                }}
              >
                {_}
              </ReactDraggable.default>
            ) : (
              _
            )}
          </FreezeView>
        </Stack>
      </Dialog>
    </Transition>
  );
}
export {
  FeedbackIcon,
  MoreVerticalIcon,
  DevicesIcon,
  InstallDesktopIcon,
  DownloadIcon,
};
export { AppDialog };
