import type { ReactNode } from "react";

import { ConversationMessages } from "../conversation/blocks/ConversationMessages.tsx";
import type { Message } from "../../../shared/types";

interface AgentWelcomeMessageProps {
  welcomeMessage: any;
  index: number;
  renderAvatar: (message: Message) => ReactNode;
  fallbackModel: string;
  handleWebSearchSourcesClick: ({ sources }: { sources: boolean }) => void;
  isTextToSpeechEnabled: boolean;
  fontSize: string;
  contentWidth: string | number;
  showOpenInCodePen: boolean;
}

/** One of the welcome messages the agent opens the chat with. */
export function AgentWelcomeMessage({
  welcomeMessage,
  index,
  renderAvatar,
  fallbackModel,
  handleWebSearchSourcesClick,
  isTextToSpeechEnabled,
  fontSize,
  contentWidth,
  showOpenInCodePen,
}: AgentWelcomeMessageProps) {
  return (
    <div className="rounded-lg px-4">
      <ConversationMessages
        defaultShowAudio={false}
        renderAvatar={renderAvatar}
        showActions={false}
        message={{
          role: "assistant",
          model: fallbackModel,
          content: welcomeMessage.content,
          type: welcomeMessage.type,
          uuid: welcomeMessage.uuid,
        }}
        onWebSearchSourcesClick={handleWebSearchSourcesClick}
        animateCharacters={true}
        audioEnabled={isTextToSpeechEnabled}
        fontSize={fontSize}
        contentWidth={contentWidth}
        showOpenInCodePen={showOpenInCodePen}
      />
    </div>
  );
}
