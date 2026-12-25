import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { useRef, useState } from "react";
import "../MessageContent.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";

import { ThinkingSummary } from "../components/text/ThinkingSummary.jsx";
import {
  ThinkingBlockCollapseButton,
  ThinkingSideLine,
  ThinkingText,
} from "./ThinkingBlockViewElements.jsx";
export function ThinkingBlockView({
  durationSeconds,
  content,
  renderTextContent,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsRef = useRef(null);
  return (
    <details
      ref={detailsRef}
      open={isOpen}
      data-element-id="thinking-block"
      className="text-slate-900 dark:text-white mb-4 scroll-mt-32"
    >
      <ThinkingSummary
        data-element-id="thinking-block-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
        scale="sm"
      >
        <Text underlineOnHover layout="rowStart" gap="2">
          {durationSeconds ? (
            <span>
              <Trans
                id="p-qZe4"
                /* Thought for {durationSeconds} seconds */ values={{
                  durationSeconds,
                }}
              />
            </span>
          ) : (
            <span>
              <Trans id="cDuld0" /* Thought for a while */ />
            </span>
          )}
        </Text>
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          <ChevronDownIcon className="w-4 h-4" />
        </span>
      </ThinkingSummary>
      <ThinkingText>
        <ThinkingBlockCollapseButton
          data-element-id="thinking-block-collapse-button"
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => {
            setIsOpen(false);
            requestAnimationFrame(() => {
              detailsRef.current?.scrollIntoView({
                block: "nearest",
              });
            });
          }}
        >
          <ThinkingSideLine />
        </ThinkingBlockCollapseButton>
        {renderTextContent(getMessageText(content))}
      </ThinkingText>
    </details>
  );
}
