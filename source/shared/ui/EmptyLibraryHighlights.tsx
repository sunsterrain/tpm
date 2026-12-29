import { joinClassNames } from "../utils/joinClassNames.ts";

import { EmptyStateSampleCard } from "./layout/EmptyStateSampleCard.tsx";

import type { Key } from "react";

/** The grid of short selling points on an empty library screen. */
export function EmptyLibraryHighlights({ highlights }: { highlights: any }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-20">
      {highlights!.map((highlight: any, index: Key) => (
        <EmptyStateSampleCard key={index}>
          <div
            className={`flex items-center justify-center rounded-lg flex-shrink-0 h-7 w-7 ${joinClassNames("bg-gradient-to-br", highlight.gradient) ?? ""}`}
          >
            <highlight.icon className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-medium text-gray-700 dark:text-gray-200 text-sm">
            {highlight.label}
          </span>
        </EmptyStateSampleCard>
      ))}
    </div>
  );
}
