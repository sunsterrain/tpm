import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import {
  QuotationAndChatIcons,
  ChatSparkleIcon,
} from "../../../shared/icons/QuotationAndChatIcons.jsx";
import { useEffect, useRef, useState } from "react";
import { closestKatexElement } from "../conversation/closestKatexElement.js";
import {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
} from "../../canvas/canvasPreferences.js";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { Text } from "../../../shared/ui/Text.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { SelectionActionButton } from "../../../shared/ui/buttons/SelectionActionButton.jsx";
import {
  HideMenuCard,
  QuoteSection,
  SelectionDivider,
  SelectionMoreMenuPanel,
  SelectionMoreTrigger,
  TextSelectionHideMenuItem,
  TextSelectionPanelBox,
} from "./SelectionPanelElements.jsx";

function getSelectedText(selection) {
  let element;

  const selection2 = selection.toString();
  if (selection.rangeCount === 0) return selection2;
  const range = selection.getRangeAt(0).cloneRange();
  const closestKatexElementResult = closestKatexElement(range.startContainer);
  if (closestKatexElementResult) {
    range.setStartBefore(closestKatexElementResult);
  }
  const closestKatexElementResult2 = closestKatexElement(range.endContainer);
  if (closestKatexElementResult2) {
    range.setEndAfter(closestKatexElementResult2);
  }
  const clonedContents = range.cloneContents();
  const elements = clonedContents.querySelectorAll(".katex");
  if (elements.length === 0) {
    return selection2;
  }
  elements.forEach((katexElement) => {
    const textContent = katexElement.querySelector(
      'annotation[encoding="application/x-tex"]',
    )?.textContent;
    if (textContent == null) return;
    const displayElement = katexElement.closest(".katex-display");
    const replacementElement = document.createElement(
      displayElement ? "div" : "span",
    );
    replacementElement.style.whiteSpace = "pre";
    replacementElement.textContent = `$$${textContent.trim()}$$`;
    (displayElement || katexElement).replaceWith(replacementElement);
  });
  (element = document.createElement("div")).style.position = "fixed";
  element.style.left = "-100000px";
  element.style.top = "0";
  element.append(clonedContents);
  document.body.append(element);
  const innerText = element.innerText;
  element.remove();
  return innerText;
}

export function SelectionPanel({ cssSelector = "body", onQuote, onAsk }) {
  const [isToolbarVisible, setIsToolbarVisible] = useState(false);
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });
  const [selectedText, setSelectedText] = useState("");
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
          setSelectedText(getSelectedText(selection).trim());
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
      <TextSelectionPanelBox
        data-element-id="text-selection-panel"
        ref={divRef}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translateX(-50%)",
        }}
      >
        <QuoteSection>
          <SelectionActionButton
            data-element-id="text-selection-quote-button"
            onClick={() => {
              onQuote(selectedText);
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
          </SelectionActionButton>
          <SelectionActionButton
            data-element-id="text-selection-ask-button"
            onClick={() => {
              onAsk({
                selectedText,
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
          </SelectionActionButton>
          <SelectionDivider />
          <Dropdown position="relative">
            <SelectionMoreTrigger data-element-id="text-selection-more-menu-button">
              <MoreVerticalIcon />
            </SelectionMoreTrigger>
            <PopTransition>
              <SelectionMoreMenuPanel
                data-element-id="text-selection-more-menu"
                anchor={{
                  to: "bottom end",
                }}
                className="z-[301]"
              >
                <HideMenuCard>
                  <MenuItem>
                    {({ focus }) => (
                      <TextSelectionHideMenuItem
                        data-element-id="text-selection-hide-menu-item"
                        onClick={handleClick}
                        className={`${focus ? "bg-slate-900/10 dark:bg-white/10" : ""} group min-h-8 py-1.5`}
                      >
                        <EyeOffIcon
                          width="16px"
                          height="16px"
                          className="shrink-0 text-slate-500 dark:text-slate-400"
                        />
                        <Trans id="qPpLAS" /* Hide menu */ />
                      </TextSelectionHideMenuItem>
                    )}
                  </MenuItem>
                </HideMenuCard>
              </SelectionMoreMenuPanel>
            </PopTransition>
          </Dropdown>
        </QuoteSection>
      </TextSelectionPanelBox>
    );
  }
  return null;
}
