import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { QuotationAndChatIcons } from "../icons/QuotationAndChatIcons.jsx";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
  closestKatexElement,
} from "../ChatPage.jsx";
import { ChatSparkleIcon } from "../icons/QuotationAndChatIcons.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function SelectionPanel({ cssSelector = "body", onQuote, onAsk }) {
  const [isToolbarVisible, setIsToolbarVisible] = useState(false);
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });
  const [text, setText] = useState("");
  const [floatingToolbarPosition] = useFloatingToolbarPosition("top");
  const [, setEnableFloatingToolbar] = useEnableFloatingToolbar(true);
  const divRef = useRef(null);
  const handleClick = () => {
    setEnableFloatingToolbar(false);
    setIsToolbarVisible(false);
    window.getSelection().removeAllRanges();
    toast.success(
      i18n._({
        id: "XdXFN1" /* Floating toolbar hidden. You can enable it again in Settings > Message Display > Floating... */,
      }),
    );
  };
  useEffect(() => {
    const handleEvent = async (event) => {
      setTimeout(() => {
        const selection = window.getSelection();
        if (
          selection.toString().trim().length > 0 &&
          selection.rangeCount > 0
        ) {
          let target = event.target;
          let isInsideTarget = false;
          for (; target; ) {
            if (target.matches && target.matches(cssSelector)) {
              isInsideTarget = true;
              break;
            }
            target = target.parentElement;
          }
          if (!isInsideTarget) return;
          const rect = selection.getRangeAt(0).getBoundingClientRect();
          const amount =
            floatingToolbarPosition === "bottom"
              ? rect.bottom + window.scrollY + 10
              : rect.top + window.scrollY - 40 - 10;
          setText(
            (function (selection) {
              let element;
              let innerText;
              const selection2 = selection.toString();
              if (selection.rangeCount === 0) return selection2;
              const range = selection.getRangeAt(0).cloneRange();
              const closestKatexElementResult = closestKatexElement(
                range.startContainer,
              );
              if (closestKatexElementResult) {
                range.setStartBefore(closestKatexElementResult);
              }
              const closestKatexElementResult2 = closestKatexElement(
                range.endContainer,
              );
              if (closestKatexElementResult2) {
                range.setEndAfter(closestKatexElementResult2);
              }
              const clonedContents = range.cloneContents();
              const elements = clonedContents.querySelectorAll(".katex");
              return elements.length === 0
                ? selection2
                : (elements.forEach((katexElement) => {
                    const textContent = katexElement.querySelector(
                      'annotation[encoding="application/x-tex"]',
                    )?.textContent;
                    if (textContent == null) return;
                    const displayElement =
                      katexElement.closest(".katex-display");
                    const replacementElement = document.createElement(
                      displayElement ? "div" : "span",
                    );
                    replacementElement.style.whiteSpace = "pre";
                    replacementElement.textContent = `$$${textContent.trim()}$$`;
                    (displayElement || katexElement).replaceWith(
                      replacementElement,
                    );
                  }),
                  ((element = document.createElement("div")).style.position =
                    "fixed"),
                  (element.style.left = "-100000px"),
                  (element.style.top = "0"),
                  element.append(clonedContents),
                  document.body.append(element),
                  (innerText = element.innerText),
                  element.remove(),
                  innerText);
            })(selection).trim(),
          );
          setPosition({
            x: Math.min(rect.left + rect.width / 2, window.innerWidth - 200),
            y: amount,
          });
          setIsToolbarVisible(true);
        } else setIsToolbarVisible(false);
      }, 20);
    };
    document.addEventListener("mouseup", handleEvent);
    document.addEventListener("touchend", handleEvent);
    return () => {
      document.removeEventListener("mouseup", handleEvent);
      document.removeEventListener("touchend", handleEvent);
    };
  }, [cssSelector, floatingToolbarPosition]);
  if (isToolbarVisible) {
    return (
      <div
        data-element-id="text-selection-panel"
        ref={divRef}
        className="fixed z-[300] animate-in fade-in slide-in-from-bottom-2 duration-200"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translateX(-50%)",
        }}
      >
        <div className="flex items-center gap-0.5 rounded-xl bg-white p-1 text-slate-900 shadow-lg ring-1 ring-slate-200 dark:bg-[--main-dark-popup-color] dark:text-white dark:ring-white/[15%]">
          <button
            data-element-id="text-selection-quote-button"
            className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
            onClick={() => {
              onQuote(text);
              setIsToolbarVisible(false);
              window.getSelection().removeAllRanges();
            }}
          >
            <QuotationAndChatIcons
              width="18px"
              height="18px"
              className="shrink-0 text-slate-500 dark:text-slate-400"
            />
            <Text scale="sm" nowrap>
              <Trans id="ZhhOwV" /* Quote */ />
            </Text>
          </button>
          <button
            data-element-id="text-selection-ask-button"
            className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
            onClick={() => {
              onAsk({
                selectedText: text,
                position,
              });
              setIsToolbarVisible(false);
              window.getSelection().removeAllRanges();
            }}
          >
            <ChatSparkleIcon className="shrink-0 text-slate-500 dark:text-slate-400" />
            <Text scale="sm" nowrap>
              <Trans id="EaH0Xm" /* Ask... */ />
            </Text>
          </button>
          <div className="h-4 w-px shrink-0 bg-slate-200 dark:bg-white/15" />
          <Menu as="div" className="relative">
            <MenuButton
              data-element-id="text-selection-more-menu-button"
              className="flex h-8 w-8 touch-manipulation items-center justify-center rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 data-[open]:bg-slate-900/10 dark:text-slate-400 dark:hover:bg-white/10 dark:active:bg-white/15 dark:data-[open]:bg-white/10"
            >
              <MoreVerticalIcon />
            </MenuButton>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <MenuItems
                data-element-id="text-selection-more-menu"
                anchor={{
                  to: "bottom end",
                }}
                className="absolute z-[301] mt-2 focus:outline-none"
              >
                <div className="p-1 rounded-xl bg-white text-slate-900 dark:bg-[--main-dark-popup-color] dark:text-white shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%]">
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="text-selection-hide-menu-item"
                        onClick={handleClick}
                        rounded="lg"
                        layout="row"
                        gap="1.5"
                        fullWidth
                        transition="colors"
                        scale="sm"
                        padding="chip"
                        wrap="nowrap"
                        className={`${focus ? "bg-slate-900/10 dark:bg-white/10" : ""} group min-h-8 py-1.5`}
                      >
                        <EyeOffIcon
                          width="16px"
                          height="16px"
                          className="shrink-0 text-slate-500 dark:text-slate-400"
                        />
                        <Trans id="qPpLAS" /* Hide menu */ />
                      </Button>
                    )}
                  </MenuItem>
                </div>
              </MenuItems>
            </Transition>
          </Menu>
        </div>
      </div>
    );
  }
  return null;
}
