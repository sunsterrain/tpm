import type { ComponentProps } from "react";
import { useWorkspaceOptions } from "./context/composerContexts.ts";

import { Trans } from "@lingui/react";
import { ComposerTextArea } from "./ComposerTextArea.tsx";
import { ComposerActions } from "./ComposerActions.tsx";
import { SendControls } from "./SendControls.tsx";

function EnterMessageTipBubble(props: ComponentProps<"div">) {
  return <div className="relative rounded-xl px-5 py-3 text-white bg-blue-600 z-50" {...props} />;
}

function ChatInputActions() {
  return (
    <div
      className="flex justify-between items-center gap-2 w-full px-1 py-1"
      data-element-id="chat-input-actions"
    >
      <ComposerActions />
      <SendControls />
    </div>
  );
}

export function InputRow() {
  const { showFirstMsgTooltip } = useWorkspaceOptions();

  return (
    <div data-element-id="input-row" className="w-full relative">
      {showFirstMsgTooltip ? (
        <div className="absolute z-[100] up-down-animation -top-14 start-1/3">
          <EnterMessageTipBubble>
            <p className="text-sm font-medium">
              <Trans id="Enter your message here" />
            </p>
            <div className="h-3 w-3 absolute bg-blue-600 -bottom-1 left-1/2 -translate-x-1/2 transform rotate-45" />
          </EnterMessageTipBubble>
        </div>
      ) : null}
      <ComposerTextArea />
      <ChatInputActions />
    </div>
  );
}
