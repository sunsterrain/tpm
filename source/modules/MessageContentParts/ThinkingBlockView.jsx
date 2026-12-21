import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../MessageContent.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export function ThinkingBlockView({
  durationSeconds,
  content,
  renderTextContent,
}) {
  let [i, l] = React.useState(false),
    detailsRef = React.useRef(null);
  return (
    <details
      ref={detailsRef}
      open={i}
      data-element-id="thinking-block"
      className="text-slate-900 dark:text-white mb-4 scroll-mt-32"
    >
      <summary
        data-element-id="thinking-block-toggle-button"
        onClick={(e) => {
          e.preventDefault();
          l((e) => !e);
        }}
        className="text-sm text-gray-500 italic inline-flex items-center gap-1 cursor-pointer"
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
          className={`transition-transform transform ${i ? "rotate-0" : "-rotate-90"}`}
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
            l(false);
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
