import type { Prompt } from "../../shared/types";
import { Trans } from "@lingui/react";
import { GrayPillButton } from "../../shared/ui/buttons/GrayPillButton.tsx";

export function UsePromptButton({
  prompt,
  applyPrompt,
}: {
  prompt: Prompt;
  applyPrompt: (prompt: Prompt) => void;
}) {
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
