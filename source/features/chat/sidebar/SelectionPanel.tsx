import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.tsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import { ChatSparkleIcon } from "../../../shared/icons/ChatSparkleIcon.tsx";
import { QuoteBubbleIcon } from "../../../shared/icons/QuoteBubbleIcon.tsx";
import { useEffect, useRef, useState } from "react";
import { closestKatexElement } from "../conversation/closestKatexElement.ts";
import {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
} from "../../canvas/canvasPreferences.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { Text } from "../../../shared/ui/Text.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { SelectionActionButton } from "../ui/SelectionActionButton.tsx";
import {
  HideMenuCard,
  QuoteSection,
  SelectionDivider,
  SelectionMoreMenuPanel,
  SelectionMoreTrigger,
  TextSelectionHideMenuItem,
  TextSelectionPanelBox,
} from "./SelectionPanelElements.tsx";

function getSelectedText(selection: Selection | null) {
  const selectedText = selection!.toString();
  if (selection!.rangeCount === 0) return selectedText;
  const range = selection!.getRangeAt(0).cloneRange();
  const startFormula = closestKatexElement(range.startContainer);
  if (startFormula) {
    range.setStartBefore(startFormula);
  }
  const endFormula = closestKatexElement(range.endContainer);
  if (endFormula) {
    range.setEndAfter(endFormula);
  }
  const clonedContents = range.cloneContents();
  const elements = clonedContents.querySelectorAll(".katex");
  if (elements.length === 0) {
    return selectedText;
  }
  elements.forEach((katexElement) => {
    const textContent = katexElement.querySelector(
      'annotation[encoding="application/x-tex"]',
    )?.textContent;
    if (textContent == null) return;
    const displayElement = katexElement.closest(".katex-display");
    const replacementElement = document.createElement(displayElement ? "div" : "span");
    replacementElement.style.whiteSpace = "pre";
    replacementElement.textContent = `$$${textContent.trim()}$$`;
    (displayElement || katexElement).replaceWith(replacementElement);
  });
  const highlightElement = document.createElement("div");
  highlightElement.style.position = "fixed";
  highlightElement.style.left = "-100000px";
  highlightElement.style.top = "0";
  highlightElement.append(clonedContents);
  document.body.append(highlightElement);
  const innerText = highlightElement.innerText;
  highlightElement.remove();
  return innerText;
}

interface SelectionPanelProps {
  cssSelector?: string;
  onQuote: (selectedText: string) => void;
  onAsk: (value: { selectedText: string; position: { x: number; y: number } }) => void;
}

export function SelectionPanel({ cssSelector = "body", onQuote, onAsk }: SelectionPanelProps) {
  const [isToolbarVisible, setIsToolbarVisible] = useState(false);
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });
  const [selectedText, setSelectedText] = useState("");
  const [floatingToolbarPosition] = useFloatingToolbarPosition("top");
  const [, setEnableFloatingToolbar] = useEnableFloatingToolbar(true);
  const divRef = useRef<HTMLElement | null>(null);
  const closeToolbar = () => {
    setEnableFloatingToolbar(false);
    setIsToolbarVisible(false);
    window.getSelection()!.removeAllRanges();
    toast.success(
      i18n._({
        id: "XdXFN1" /* Floating toolbar hidden. You can enable it again in Settings > Message Display > Floating... */,
      }),
    );
  };
  useEffect(() => {
    const updateSelectionPanel = async (event: any) => {
      setTimeout(() => {
        const selection = window.getSelection();
        if (selection!.toString().trim().length > 0 && selection!.rangeCount > 0) {
          let target = event.target;
          let isInsideTarget = false;
          while (target) {
            if (target.matches && target.matches(cssSelector)) {
              isInsideTarget = true;
              break;
            }
            target = target.parentElement;
          }
          if (!isInsideTarget) return;
          const rect = selection!.getRangeAt(0).getBoundingClientRect();
          const toolbarTop =
            floatingToolbarPosition === "bottom"
              ? rect.bottom + window.scrollY + 10
              : rect.top + window.scrollY - 40 - 10;
          setSelectedText(getSelectedText(selection).trim());
          setPosition({
            x: Math.min(rect.left + rect.width / 2, window.innerWidth - 200),
            y: toolbarTop,
          });
          setIsToolbarVisible(true);
        } else setIsToolbarVisible(false);
      }, 20);
    };
    document.addEventListener("mouseup", updateSelectionPanel);
    document.addEventListener("touchend", updateSelectionPanel);
    return () => {
      document.removeEventListener("mouseup", updateSelectionPanel);
      document.removeEventListener("touchend", updateSelectionPanel);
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
              window.getSelection()!.removeAllRanges();
            }}
          >
            <QuoteBubbleIcon width="18px" height="18px" tone="slate-500 | slate-400" noShrink />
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
              window.getSelection()!.removeAllRanges();
            }}
          >
            <ChatSparkleIcon tone="slate-500 | slate-400" noShrink />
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
                layer="301"
              >
                <HideMenuCard>
                  <MenuItem>
                    {({ focus }) => (
                      <TextSelectionHideMenuItem
                        data-element-id="text-selection-hide-menu-item"
                        onClick={closeToolbar}
                        group
                        py="1.5"
                        minHeight="8"
                        focus={focus}
                      >
                        <EyeOffIcon
                          width="16px"
                          height="16px"
                          tone="slate-500 | slate-400"
                          noShrink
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
