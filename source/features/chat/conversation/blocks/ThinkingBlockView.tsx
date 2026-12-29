import { type ComponentProps, type Key, type ReactNode, useRef, useState } from "react";
import { ChevronDownIcon } from "../../../../shared/icons/ChevronDownIcon.tsx";
import { getMessageText } from "../messageText.ts";
import { Trans } from "@lingui/react";

import { ThinkingSummary } from "../../ui/ThinkingSummary.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";

function ThinkingSideLine(props: ComponentProps<"span">) {
  return (
    <span
      className="absolute inset-y-0 transition-colors start-2 w-0.5 group-hover/thinking-border:bg-gray-400 dark:group-hover/thinking-border:bg-gray-500"
      {...props}
    />
  );
}

interface ThinkingBlockViewProps {
  durationSeconds: number;
  content: string;
  renderTextContent: (
    blockText: string,
    blockKey?: string | number | bigint | symbol | Key | undefined,
  ) => ReactNode;
}

export function ThinkingBlockView({
  durationSeconds,
  content,
  renderTextContent,
}: ThinkingBlockViewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement | null>(null);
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
        className="text-sm"
      >
        <span className="hover:underline flex items-center justify-start gap-2">
          {durationSeconds ? (
            <span>
              <Trans
                id="{durationSeconds, plural, one {Thought for # second} other {Thought for # seconds}}"
                values={{
                  durationSeconds,
                }}
              />
            </span>
          ) : (
            <span>
              <Trans id="Thought for a while" />
            </span>
          )}
        </span>
        <span className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}>
          <ChevronDownIcon className="w-4 h-4" />
        </span>
      </ThinkingSummary>
      <div className="text-slate-600 dark:text-slate-400 relative ps-4 italic border-s-2">
        <Button
          className="cursor-pointer absolute inset-y-0 group/thinking-border -start-2.5 w-4"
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
        </Button>
        {renderTextContent(getMessageText(content))}
      </div>
    </details>
  );
}
