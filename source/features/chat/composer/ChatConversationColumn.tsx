import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.ts";

import { ChatHeader } from "./ChatHeader.tsx";
import { ConversationBody } from "./ConversationBody.tsx";
import { Trans } from "@lingui/react";
import { BulkChatActions } from "../sidebar/BulkChatActions.tsx";
import { ChatComposerSection } from "./ChatComposerSection.tsx";
import { FloatingColumnFooter } from "../ui/FloatingColumnFooter.tsx";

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
    <div className="flex flex-col h-full flex-1 min-w-0">
      <ChatHeader />
      <ConversationBody />
      {requireSelectCharacterBeforeChat && !fallbackCharacter && isNewChat ? (
        <div className="w-full z-30 transition-all duration-300">
          <div className="p-4 text-center text-gray-500 bg-white dark:bg-gray-950">
            <Trans id="To get started, select an AI agent" />
          </div>
        </div>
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
        className={`${
          checkIsExampleChat() ||
          (requireSelectCharacterBeforeChat && !fallbackCharacter && isNewChat)
            ? "hidden"
            : ""
        } ${selectMode || isDraftEditorOpen ? "hidden" : ""}`}
      >
        <ChatComposerSection />
      </FloatingColumnFooter>
    </div>
  );
}
