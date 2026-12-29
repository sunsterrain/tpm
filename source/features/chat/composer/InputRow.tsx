import { useWorkspaceOptions } from "./context/composerContexts.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { ComposerTextArea } from "./ComposerTextArea.tsx";
import { ComposerActions } from "./ComposerActions.tsx";
import { SendControls } from "./SendControls.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";
import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function EnterMessageTip(props: StackProps) {
  return (
    <Box
      position="absolute"
      layer="100"
      className="up-down-animation -top-14 start-1/3"
      {...props}
    />
  );
}

function EnterMessageTipBubble(props: StackProps) {
  return (
    <Box
      position="relative"
      rounded="xl"
      px="5"
      py="3"
      tone="white"
      fill="accent"
      layer="50"
      {...props}
    />
  );
}

function EnterMessageTipArrow(props: StackProps) {
  return (
    <Box
      box="3"
      position="absolute"
      fill="accent"
      className="-bottom-1 left-1/2 -translate-x-1/2 transform rotate-45"
      {...props}
    />
  );
}

function ChatInputActionsRow(props: ComponentProps<typeof SplitRow>) {
  return <SplitRow gap="2" fullWidth px="1" py="1" {...props} />;
}

function ChatInputActions() {
  return (
    <ChatInputActionsRow data-element-id="chat-input-actions">
      <ComposerActions />
      <SendControls />
    </ChatInputActionsRow>
  );
}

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
