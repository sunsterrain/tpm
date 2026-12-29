import { joinClassNames } from "../utils/joinClassNames.ts";
import { CenteredRow } from "./CenteredRow.tsx";
import { ResponsiveGrid } from "./ResponsiveGrid.tsx";
import { EmptyStateSampleCard } from "./layout/EmptyStateSampleCard.tsx";
import { Text } from "./Text.tsx";
import type { Key } from "react";

/** The grid of short selling points on an empty library screen. */
export function EmptyLibraryHighlights({ highlights }: { highlights: any }) {
  return (
    <ResponsiveGrid columns={{ base: 1, sm: 2 }} gap={2} mt="20">
      {highlights!.map((highlight: any, index: Key) => (
        <EmptyStateSampleCard key={index}>
          <CenteredRow
            rounded="lg"
            shrinkNone
            box="7"
            className={joinClassNames("bg-gradient-to-br", highlight.gradient)}
          >
            <highlight.icon className="w-3.5 h-3.5 text-white" />
          </CenteredRow>
          <Text weight="medium" tone="grayBody" scale="sm">
            {highlight.label}
          </Text>
        </EmptyStateSampleCard>
      ))}
    </ResponsiveGrid>
  );
}
