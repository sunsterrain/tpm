import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
export function PromptView({ prompt }) {
  return prompt ? (
    <details className="group no-marker mb-4 text-sm ms-2">
      <summary className="inline-flex cursor-pointer items-center gap-1 text-gray-500 italic">
        <span className="hover:underline">
          <Trans id="Ha21G-" />
        </span>
        <ChevronDownIcon className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0" />
      </summary>
      <div className="mt-2 whitespace-pre-wrap border-s-2 ps-4 text-slate-600 dark:text-slate-300">
        {prompt}
      </div>
    </details>
  ) : null;
}
