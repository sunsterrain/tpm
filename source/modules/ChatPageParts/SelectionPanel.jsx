import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { QuotationAndChatIcons } from "../icons/QuotationAndChatIcons.jsx";
import * as React from "react";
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
  let [flag, setFlag] = React.useState(false),
    [record, setRecord] = React.useState({
      x: 0,
      y: 0,
    }),
    [text, setText] = React.useState(""),
    [floatingToolbarPosition] = useFloatingToolbarPosition("top"),
    [, callback] = useEnableFloatingToolbar(true),
    divRef = React.useRef(null),
    handleClick = () => {
      callback(false);
      setFlag(false);
      window.getSelection().removeAllRanges();
      toast.success(
        i18n._({
          id: "XdXFN1",
        }),
      );
    };
  return (React.useEffect(() => {
    let helper = async (event) => {
      setTimeout(() => {
        let value = window.getSelection();
        if (value.toString().trim().length > 0 && value.rangeCount > 0) {
          let target = event.target,
            flag2 = false;
          for (; target; ) {
            if (target.matches && target.matches(cssSelector)) {
              flag2 = true;
              break;
            }
            target = target.parentElement;
          }
          if (!flag2) return;
          let rect = value.getRangeAt(0).getBoundingClientRect(),
            amount =
              floatingToolbarPosition === "bottom"
                ? rect.bottom + window.scrollY + 10
                : rect.top + window.scrollY - 40 - 10;
          setText(
            (function (value2) {
              let element,
                innerText,
                value3 = value2.toString();
              if (value2.rangeCount === 0) return value3;
              let value4 = value2.getRangeAt(0).cloneRange(),
                closestKatexElementResult = closestKatexElement(
                  value4.startContainer,
                );
              closestKatexElementResult &&
                value4.setStartBefore(closestKatexElementResult);
              let closestKatexElementResult2 = closestKatexElement(
                value4.endContainer,
              );
              closestKatexElementResult2 &&
                value4.setEndAfter(closestKatexElementResult2);
              let element2 = value4.cloneContents(),
                elements = element2.querySelectorAll(".katex");
              return elements.length === 0
                ? value3
                : (elements.forEach((element3) => {
                    let textContent = element3.querySelector(
                      'annotation[encoding="application/x-tex"]',
                    )?.textContent;
                    if (textContent == null) return;
                    let element4 = element3.closest(".katex-display"),
                      element5 = document.createElement(
                        element4 ? "div" : "span",
                      );
                    element5.style.whiteSpace = "pre";
                    element5.textContent = `$$${textContent.trim()}$$`;
                    (element4 || element3).replaceWith(element5);
                  }),
                  ((element = document.createElement("div")).style.position =
                    "fixed"),
                  (element.style.left = "-100000px"),
                  (element.style.top = "0"),
                  element.append(element2),
                  document.body.append(element),
                  (innerText = element.innerText),
                  element.remove(),
                  innerText);
            })(value).trim(),
          );
          setRecord({
            x: Math.min(rect.left + rect.width / 2, window.innerWidth - 200),
            y: amount,
          });
          setFlag(true);
        } else setFlag(false);
      }, 20);
    };
    document.addEventListener("mouseup", helper);
    document.addEventListener("touchend", helper);
    return () => {
      document.removeEventListener("mouseup", helper);
      document.removeEventListener("touchend", helper);
    };
  }, [cssSelector, floatingToolbarPosition]),
  flag) ? (
    <div
      data-element-id="text-selection-panel"
      ref={divRef}
      className="fixed z-[300] animate-in fade-in slide-in-from-bottom-2 duration-200"
      style={{
        left: `${record.x}px`,
        top: `${record.y}px`,
        transform: "translateX(-50%)",
      }}
    >
      <div className="flex items-center gap-0.5 rounded-xl bg-white p-1 text-slate-900 shadow-lg ring-1 ring-slate-200 dark:bg-[--main-dark-popup-color] dark:text-white dark:ring-white/[15%]">
        <button
          data-element-id="text-selection-quote-button"
          className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
          onClick={() => {
            onQuote(text);
            setFlag(false);
            window.getSelection().removeAllRanges();
          }}
        >
          <QuotationAndChatIcons
            width="18px"
            height="18px"
            className="shrink-0 text-slate-500 dark:text-slate-400"
          />
          <Text scale="sm" nowrap>
            <Trans id="ZhhOwV" />
          </Text>
        </button>
        <button
          data-element-id="text-selection-ask-button"
          className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
          onClick={() => {
            onAsk({
              selectedText: text,
              position: record,
            });
            setFlag(false);
            window.getSelection().removeAllRanges();
          }}
        >
          <ChatSparkleIcon className="shrink-0 text-slate-500 dark:text-slate-400" />
          <Text scale="sm" nowrap>
            <Trans id="EaH0Xm" />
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
            as={React.Fragment}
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
                      <Trans id="qPpLAS" />
                    </Button>
                  )}
                </MenuItem>
              </div>
            </MenuItems>
          </Transition>
        </Menu>
      </div>
    </div>
  ) : null;
}
