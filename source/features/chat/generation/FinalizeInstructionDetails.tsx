import { Trans } from "@lingui/react";
import { ThinkingSummary } from "../ui/ThinkingSummary.tsx";

import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";

export function FinalizeInstructionDetails({ prompt }: { prompt: string | undefined }) {
  if (prompt) {
    return (
      <details className="group no-marker mb-4 text-sm ms-2">
        <ThinkingSummary>
          <span className="hover:underline">
            <Trans id="Finalize instruction" />
          </span>
          <ChevronDownIcon className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0" />
        </ThinkingSummary>
        <div className="text-slate-600 dark:text-slate-300 mt-2 ps-4 whitespace-pre-wrap border-s-2">
          {prompt}
        </div>
      </details>
    );
  }
  return null;
}
