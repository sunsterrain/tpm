import { joinClassNames } from "../utils/joinClassNames.ts";
import { CenteredRow } from "./CenteredRow.jsx";
import { ResponsiveGrid } from "./ResponsiveGrid.jsx";
import { EmptyStateSampleCard } from "./layout/EmptyStateSampleCard.jsx";
import { Text } from "./Text.jsx";

/** The grid of short selling points on an empty library screen. */
export function EmptyLibraryHighlights({ highlights }) {
  return (
    <ResponsiveGrid columns={{ base: 1, sm: 2 }} gap={2} mt="20">
      {highlights.map((highlight, index) => (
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
