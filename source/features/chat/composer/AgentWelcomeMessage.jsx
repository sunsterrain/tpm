import { Stack } from "../../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.jsx";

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
}) {
  return (
    <Stack rounded="lg" px="4" className={joinClassNames()}>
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
