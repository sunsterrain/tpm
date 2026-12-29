import { Box } from "../../../shared/ui/Box.tsx";
import { Trans } from "@lingui/react";

import { InfoCircleIconSection, MultiResponseInfoIcon } from "./MultiResponseGroupElements.tsx";

interface PickResponseHintProps {
  responseCount: number;
  maxWidth: string | number;
}

/** Explains that one answer can be picked, or the chat continued with all of them. */
export function PickResponseHint({ responseCount, maxWidth }: PickResponseHintProps) {
  return (
    <Box
      mx="auto"
      layer="5"
      style={{
        maxWidth,
      }}
    >
      <InfoCircleIconSection>
        <MultiResponseInfoIcon />
        <Trans
          id="HHtxz6"
          /* Pick a primary response or continue the chat in parallel with {0} models. */ values={{
            0: responseCount,
          }}
        />
      </InfoCircleIconSection>
    </Box>
  );
}
