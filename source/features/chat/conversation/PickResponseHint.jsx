import { Trans } from "@lingui/react";

import { InfoCircleIconSection, MultiResponseInfoIcon } from "./MultiResponseGroupElements.jsx";

/** Explains that one answer can be picked, or the chat continued with all of them. */
export function PickResponseHint({ responseCount, maxWidth }) {
  return (
    <div
      className="z-[5] mx-auto"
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
    </div>
  );
}
