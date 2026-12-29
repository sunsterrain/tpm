import { useWorkspaceOptions } from "./context/composerContexts.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { ComposerTextArea } from "./ComposerTextArea.tsx";
import { ChatInputActions } from "./ChatInputActions.tsx";
import {
  EnterMessageTip,
  EnterMessageTipArrow,
  EnterMessageTipBubble,
} from "./InputRowElements.tsx";

export function InputRow() {
  const { showFirstMsgTooltip } = useWorkspaceOptions();

  return (
    <Stack data-element-id="input-row" fullWidth position="relative">
      {showFirstMsgTooltip ? (
        <EnterMessageTip>
          <EnterMessageTipBubble>
            <Paragraph scale="sm" weight="medium">
              <Trans id="irQm94" /* Enter your message here */ />
            </Paragraph>
            <EnterMessageTipArrow />
          </EnterMessageTipBubble>
        </EnterMessageTip>
      ) : null}
      <ComposerTextArea />
      <ChatInputActions />
    </Stack>
  );
}
