import type { ReactNode } from "react";

/** The small grey badge after a section title in the agent editor. */
export function EditorBadgeLabel({ children }: { children?: ReactNode }) {
  return (
    <span className="text-gray-600 dark:text-gray-300 inline-flex items-center text-xs font-medium rounded-md px-2 py-0.5 ms-1 sm:ms-2 bg-gray-500/10 dark:bg-gray-700">
      {children}
    </span>
  );
}
