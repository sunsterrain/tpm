import { Trans } from "@lingui/react";
import { GrayPillButton } from "../../shared/ui/buttons/GrayPillButton.jsx";

export function UsePromptButton({ prompt, applyPrompt }) {
  return (
    <GrayPillButton
      data-element-id="prompt-library-use-button"
      onClick={() => applyPrompt(prompt)}
      disabled={!prompt.prompt}
      style={{
        boxShadow: "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px",
      }}
    >
      <Trans id="v5uSXR" /* Use now */ />
    </GrayPillButton>
  );
}
