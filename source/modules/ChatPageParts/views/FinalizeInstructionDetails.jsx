import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { SummaryLine } from "../../components/ui/SummaryLine.jsx";
export function FinalizeInstructionDetails({ prompt }) {
  if (prompt) {
    return (
      <details className="group no-marker mb-4 text-sm ms-2">
        <SummaryLine
          layout="inlineRow"
          tone="captionGray"
          gap="1"
          italic
          cursor="pointer"
        >
          <span className="hover:underline">
            <Trans id="Ha21G-" /* Finalize instruction */ />
          </span>
          <ChevronDownIcon className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0" />
        </SummaryLine>
        <Box
          tone="bodyLight"
          mt="2"
          ps="4"
          wrapText="keepLoose"
          sideLine="startThick"
        >
          {prompt}
        </Box>
      </details>
    );
  }
  return null;
}
