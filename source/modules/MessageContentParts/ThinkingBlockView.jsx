import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { useRef, useState } from "react";
import "../MessageContent.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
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
      <summary
        data-element-id="thinking-block-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
        className="text-sm text-gray-500 italic inline-flex items-center gap-1 cursor-pointer"
      >
        <Text className="hover:underline" layout="rowStart" gap="2">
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
      </summary>
      <div className="relative border-s-2 ps-4 text-slate-600 dark:text-slate-400 italic">
        <button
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
          className="group/thinking-border absolute inset-y-0 -start-2.5 w-4 cursor-pointer"
        >
          <span className="absolute inset-y-0 start-2 w-0.5 transition-colors group-hover/thinking-border:bg-gray-400 dark:group-hover/thinking-border:bg-gray-500" />
        </button>
        {renderTextContent(getMessageText(content))}
      </div>
    </details>
  );
}
