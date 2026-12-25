import { useWorkspaceOptions } from "./context/composerContexts.js";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ComposerTextArea } from "./ComposerTextArea.jsx";
import { ChatInputActions } from "./ChatInputActions.jsx";
import {
  EnterMessageTip,
  EnterMessageTipArrow,
  EnterMessageTipBubble,
} from "./InputRowElements.jsx";

export function InputRow() {
  const { showFirstMsgTooltip } = useWorkspaceOptions();

  return (
    <Stack data-element-id="input-row" fullWidth position="relative" className={joinClassNames()}>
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
