import type { ReactNode } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.tsx";
import type { Model, Message } from "../../../shared/types";

interface AgentWelcomeMessageProps {
  welcomeMessage: any;
  index: number;
  renderAvatar: (message: Message) => ReactNode;
  modelInfo: Model;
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
  modelInfo,
  fallbackModel,
  handleWebSearchSourcesClick,
  isTextToSpeechEnabled,
  fontSize,
  contentWidth,
  showOpenInCodePen,
}: AgentWelcomeMessageProps) {
  return (
    <Stack rounded="lg" px="4">
      <ConversationMessages
        defaultShowAudio={false}
        renderAvatar={renderAvatar}
        modelLabel={`${modelInfo.title} (${modelInfo.modelID})`}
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
    </Stack>
  );
}
