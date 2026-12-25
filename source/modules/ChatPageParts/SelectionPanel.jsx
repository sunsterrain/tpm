import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { QuotationAndChatIcons } from "../icons/QuotationAndChatIcons.jsx";
import { useEffect, useRef, useState } from "react";
import {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
  closestKatexElement,
} from "../ChatPage.jsx";
import { ChatSparkleIcon } from "../icons/QuotationAndChatIcons.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
        <Stack
          ringLine="glass"
          tone="strong"
          fill="popup"
          layout="row"
          align="center"
          gap="0.5"
          padding="1"
          rounded="xl"
          shadow="lg"
        >
          <Button
            data-element-id="text-selection-quote-button"
            variant="soft"
            focusOutline="blue"
            layout="row"
            padding="listRow"
            rounded="lg"
            gap="1.5"
            transition="colors"
            touch
            className="min-h-8"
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
          </Button>
          <Button
            data-element-id="text-selection-ask-button"
            variant="soft"
            focusOutline="blue"
            layout="row"
            padding="listRow"
            rounded="lg"
            gap="1.5"
            transition="colors"
            touch
            className="min-h-8"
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
          </Button>
          <Box
            noShrink
            fill="slatePlain"
            className="h-4 w-px dark:bg-white/15"
          />
          <Dropdown position="relative">
            <MenuTrigger
              data-element-id="text-selection-more-menu-button"
              variant="soft"
              layout="rowCenter"
              focusOutline="blue"
              box="8"
              tone="soft"
              rounded="lg"
              transition="colors"
              padding="iconLg"
              touch
              className="data-[open]:bg-slate-900/10 dark:data-[open]:bg-white/10"
            >
              <MoreVerticalIcon />
            </MenuTrigger>
            <PopTransition>
              <MenuPanel
                data-element-id="text-selection-more-menu"
                anchor={{
                  to: "bottom end",
                }}
                placement="floating"
                offset="2"
                quiet
                className="z-[301]"
              >
                <Box
                  ringLine="glass"
                  tone="strong"
                  fill="popup"
                  padding="1"
                  rounded="xl"
                  shadow="lg"
                >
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
                </Box>
              </MenuPanel>
            </PopTransition>
          </Dropdown>
        </Stack>
      </div>
    );
  }
  return null;
}
