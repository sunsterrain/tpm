import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../MessageContent.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { ThinkingBlock } from "../components/layout/ThinkingBlock.jsx";
import { ThinkingBlockToggleButton } from "../components/layout/ThinkingBlockToggleButton.jsx";
import { ThinkingBlockCollapseButton } from "../components/buttons/ThinkingBlockCollapseButton.jsx";
export function ThinkingBlockView({
  durationSeconds,
  content,
  renderTextContent,
}) {
  let [isOpen, setIsOpen] = React.useState(false),
    detailsRef = React.useRef(null);
  return (
    <ThinkingBlock ref={detailsRef} open={isOpen}>
      <ThinkingBlockToggleButton
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
      >
        <span className=" hover:underline flex items-center justify-start gap-2">
          {durationSeconds ? (
            <span>
              <Trans
                id="p-qZe4"
                values={{
                  durationSeconds,
                }}
              />
            </span>
          ) : (
            <span>
              <Trans id="cDuld0" />
            </span>
          )}
        </span>
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          <ChevronDownIcon className="w-4 h-4" />
        </span>
      </ThinkingBlockToggleButton>
      <div className="relative border-s-2 ps-4 text-slate-600 dark:text-slate-400 italic">
        <ThinkingBlockCollapseButton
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
          <span className="absolute inset-y-0 start-2 w-0.5 transition-colors group-hover/thinking-border:bg-gray-400 dark:group-hover/thinking-border:bg-gray-500" />
        </ThinkingBlockCollapseButton>
        {renderTextContent(getMessageText(content))}
      </div>
    </ThinkingBlock>
  );
}
