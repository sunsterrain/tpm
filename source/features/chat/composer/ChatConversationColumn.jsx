import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.ts";
import { Column } from "../../../shared/ui/Column.jsx";
import { ChatHeader } from "./ChatHeader.jsx";
import { ConversationBody } from "./ConversationBody.jsx";
import { Trans } from "@lingui/react";
import { BulkChatActions } from "../sidebar/BulkChatActions.jsx";
import { ChatComposerSection } from "./ChatComposerSection.jsx";
import { FloatingColumnFooter } from "../ui/FloatingColumnFooter.jsx";
import { ChooseCharacterPrompt, ChooseCharacterText } from "./ChatConversationColumnElements.jsx";

export function ChatConversationColumn() {
  const { requireSelectCharacterBeforeChat, contentWidth } = useWorkspaceOptions();
  const { isNewChat, composerAreaRef, checkIsExampleChat } = useChatSession();
  const { fallbackCharacter } = useComposerModel();
  const {
    selectMode,
    toggleSelectMode,
    selectedMessageUUIDs,
    selectAllMessages,
    deselectAllMessages,
    deleteSelectedMessages,
    invertSelection,
    includeSelectedInContext,
    excludeSelectedFromContext,
  } = useMessageSelection();
  const { isDraftEditorOpen } = useChatPanels();

  return (
    <Column fullHeight grow minZero>
      <ChatHeader />
      <ConversationBody />
      {requireSelectCharacterBeforeChat && !fallbackCharacter && isNewChat ? (
        <ChooseCharacterPrompt>
          <ChooseCharacterText>
            <Trans id="rSHV7E" /* To get started, select an AI agent */ />
          </ChooseCharacterText>
        </ChooseCharacterPrompt>
      ) : null}
      {selectMode ? (
        <BulkChatActions
          selectedCount={selectedMessageUUIDs.size}
          contentWidth={contentWidth}
          onSelectAll={selectAllMessages}
          onDeselectAll={deselectAllMessages}
          onInvertSelections={invertSelection}
          onIncludeInContext={includeSelectedInContext}
          onExcludeFromContext={excludeSelectedFromContext}
          onDelete={deleteSelectedMessages}
          onExit={toggleSelectMode}
        />
      ) : null}
      <FloatingColumnFooter
        ref={composerAreaRef}
        hidden={
          checkIsExampleChat() ||
          (requireSelectCharacterBeforeChat && !fallbackCharacter && isNewChat)
        }
        display={selectMode || isDraftEditorOpen ? "hidden" : undefined}
      >
        <ChatComposerSection />
      </FloatingColumnFooter>
    </Column>
  );
}
