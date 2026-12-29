import {
  WorkspaceOptionsContext,
  ChatPageActionsContext,
  ChatSessionContext,
  ComposerModelContext,
  ComposerDraftContext,
  ComposerToolsContext,
  MessageActionsContext,
  ChatHeaderActionsContext,
  MessageSelectionContext,
  ChatPanelsContext,
} from "./composerContexts.ts";
import {
  getWorkspaceOptions,
  getChatPageActions,
  getChatSession,
  getComposerModel,
  getComposerDraft,
  getComposerTools,
  getMessageActions,
  getChatHeaderActions,
  getMessageSelection,
  getChatPanels,
} from "./composerValues.ts";
import type { ReactNode } from "react";
import type { ComposerSources } from "../composerTypes.ts";

// Shares the composer's state with the chat page, one context per area.
export function ComposerProviders({
  sources,
  children,
}: {
  sources: ComposerSources;
  children: ReactNode;
}) {
  return (
    <WorkspaceOptionsContext.Provider value={getWorkspaceOptions(sources)}>
      <ChatPageActionsContext.Provider value={getChatPageActions(sources)}>
        <ChatSessionContext.Provider value={getChatSession(sources)}>
          <ComposerModelContext.Provider value={getComposerModel(sources)}>
            <ComposerDraftContext.Provider value={getComposerDraft(sources)}>
              <ComposerToolsContext.Provider value={getComposerTools(sources)}>
                <MessageActionsContext.Provider value={getMessageActions(sources)}>
                  <ChatHeaderActionsContext.Provider value={getChatHeaderActions(sources)}>
                    <MessageSelectionContext.Provider value={getMessageSelection(sources)}>
                      <ChatPanelsContext.Provider value={getChatPanels(sources)}>
                        {children}
                      </ChatPanelsContext.Provider>
                    </MessageSelectionContext.Provider>
                  </ChatHeaderActionsContext.Provider>
                </MessageActionsContext.Provider>
              </ComposerToolsContext.Provider>
            </ComposerDraftContext.Provider>
          </ComposerModelContext.Provider>
        </ChatSessionContext.Provider>
      </ChatPageActionsContext.Provider>
    </WorkspaceOptionsContext.Provider>
  );
}
