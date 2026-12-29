import type { ReactNode } from "react";

import { ChatMessage } from "../conversation/blocks/ChatMessage.tsx";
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
      <ChatMessage
        message={{
          role: "assistant",
          model: fallbackModel,
          content: welcomeMessage.content,
          type: welcomeMessage.type,
          uuid: welcomeMessage.uuid,
        }}
        showActions={false}
        animateCharacters={true}
        appearance={{ fontSize, contentWidth, renderAvatar, showOpenInCodePen }}
        speech={{ audioEnabled: isTextToSpeechEnabled }}
        tools={{ onWebSearchSourcesClick: handleWebSearchSourcesClick }}
      />
    </div>
  );
}
