import { type ComponentProps, useState } from "react";
import { IsHttpUrl } from "../../../../shared/utils/IsHttpUrl.ts";
import { Trans } from "@lingui/react";

function ResponseCitationsToggle(props: ComponentProps<"summary">) {
  return (
    <summary
      className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 inline-flex items-center justify-center border-slate-400 dark:border-slate-600 gap-2 rounded-md px-2 py-1 border transition-colors cursor-pointer"
      {...props}
    />
  );
}

export function ResponseCitations({ citations }: { citations: any[] }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details open={isOpen} className="text-slate-900 dark:text-white text-sm mb-1">
      <ResponseCitationsToggle
        data-element-id="response-citations-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
      >
        <span>
          <Trans id="Sources:" />
        </span>
        <span className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}>
          ▼
        </span>
      </ResponseCitationsToggle>
      <div
        className="mt-1 ps-4 border-s-2 pt-2 space-y-1"
        data-element-id="response-citations-list"
      >
        {citations.map((citation, index) => (
          <div className="flex items-center space-x-2" key={index}>
            <div className="text-gray-700 dark:text-gray-300">{index + 1}:</div>
            <a
              className="text-slate-600 dark:text-slate-400 text-sm hover:underline hover:!text-blue-500"
              data-element-id="response-citations-link"
              data-element-key={citation.url}
              href={IsHttpUrl(citation.url) ? citation.url : undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              {citation.title}
            </a>
          </div>
        ))}
      </div>
    </details>
  );
}
