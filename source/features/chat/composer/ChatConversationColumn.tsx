import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.ts";
import { Column } from "../../../shared/ui/Column.tsx";
import { ChatHeader } from "./ChatHeader.tsx";
import { ConversationBody } from "./ConversationBody.tsx";
import { Trans } from "@lingui/react";
import { BulkChatActions } from "../sidebar/BulkChatActions.tsx";
import { ChatComposerSection } from "./ChatComposerSection.tsx";
import { FloatingColumnFooter } from "../ui/FloatingColumnFooter.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function ChooseCharacterPrompt(props: StackProps) {
  return <Box fullWidth layer="30" transition="all" duration="300" {...props} />;
}

function ChooseCharacterText(props: StackProps) {
  return (
    <Box
      padding="4"
      textAlign="center"
      tone="captionGray"
      fill="white"
      className="dark:bg-gray-950"
      {...props}
    />
  );
}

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
