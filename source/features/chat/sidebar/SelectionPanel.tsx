import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { type ComponentProps, useEffect, useRef, useState } from "react";

import { type MenuTriggerProps, MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.tsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import { ChatSparkleIcon } from "../../../shared/icons/ChatSparkleIcon.tsx";
import { QuoteBubbleIcon } from "../../../shared/icons/QuoteBubbleIcon.tsx";
import { closestKatexElement } from "../conversation/closestKatexElement.ts";
import {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
} from "../../canvas/canvasPreferences.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Menu, MenuItem } from "@headlessui/react";

import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { SelectionActionButton } from "../ui/SelectionActionButton.tsx";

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
  const divRef = useRef<HTMLDivElement | null>(null);
  const closeToolbar = () => {
    setEnableFloatingToolbar(false);
    setIsToolbarVisible(false);
    window.getSelection()!.removeAllRanges();
    toast.success(
      i18n._(
        "Floating toolbar hidden. You can enable it again in Settings > Message Display > Floating toolbar.",
      ),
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
      <div
        className="fixed z-[300] animate-in fade-in slide-in-from-bottom-2 duration-200"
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
            <QuoteBubbleIcon
              width="18px"
              height="18px"
              className="text-slate-500 dark:text-slate-400 shrink-0"
            />
            <span className="text-sm whitespace-nowrap">
              <Trans id="Quote" />
            </span>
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
            <ChatSparkleIcon className="text-slate-500 dark:text-slate-400 shrink-0" />
            <span className="text-sm whitespace-nowrap">
              <Trans id="Ask..." />
            </span>
          </SelectionActionButton>
          <div className="shrink-0 bg-slate-200 h-4 w-px dark:bg-white/15" />
          <Menu as="div" className="relative">
            <SelectionMoreTrigger data-element-id="text-selection-more-menu-button">
              <MoreVerticalIcon />
            </SelectionMoreTrigger>
            <PopTransition>
              <MenuPanel
                className="absolute mt-2 focus:outline-none z-[301]"
                data-element-id="text-selection-more-menu"
                anchor={{
                  to: "bottom end",
                }}
              >
                <div className="ring-1 ring-slate-200 dark:ring-white/[15%] text-slate-900 dark:text-white bg-white dark:bg-[--main-dark-popup-color] p-1 rounded-xl shadow-lg">
                  <MenuItem>
                    {({ focus }) => (
                      <TextSelectionHideMenuItem
                        data-element-id="text-selection-hide-menu-item"
                        onClick={closeToolbar}
                        className="group py-1.5 min-h-8"
                        focus={focus}
                      >
                        <EyeOffIcon
                          width="16px"
                          height="16px"
                          className="text-slate-500 dark:text-slate-400 shrink-0"
                        />
                        <Trans id="Hide menu" />
                      </TextSelectionHideMenuItem>
                    )}
                  </MenuItem>
                </div>
              </MenuPanel>
            </PopTransition>
          </Menu>
        </QuoteSection>
      </div>
    );
  }
  return null;
}

function QuoteSection(props: ComponentProps<"div">) {
  return (
    <div
      className="ring-1 ring-slate-200 dark:ring-white/[15%] text-slate-900 dark:text-white bg-white dark:bg-[--main-dark-popup-color] flex items-center gap-0.5 p-1 rounded-xl shadow-lg"
      {...props}
    />
  );
}

function SelectionMoreTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="soft"
      className="flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 h-8 w-8 text-slate-500 dark:text-slate-400 rounded-lg transition-colors p-1.5 touch-manipulation data-[open]:bg-slate-900/10 dark:data-[open]:bg-white/10"
      {...props}
    />
  );
}

function TextSelectionHideMenuItem({
  focus,
  ...props
}: Omit<ButtonProps, "focus"> & { focus: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `rounded-lg flex items-center gap-1.5 w-full transition-colors text-sm px-2 whitespace-nowrap ${focus ? "bg-slate-900/10 dark:bg-white/10" : ""}`,
        props.className,
      )}
    />
  );
}
