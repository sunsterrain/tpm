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

interface ComposerProvidersProps {
  children: ReactNode;
  page?: Record<string, any>;
  composer?: any;
  settings?: any;
  guards?: any;
  textGetters?: any;
}

// Shares the composer's state with the chat page, one context per area.
export function ComposerProviders({ children, ...sources }: ComposerProvidersProps) {
  return (
    <WorkspaceOptionsContext.Provider value={getWorkspaceOptions(sources as any)}>
      <ChatPageActionsContext.Provider value={getChatPageActions(sources as any)}>
        <ChatSessionContext.Provider value={getChatSession(sources as any)}>
          <ComposerModelContext.Provider value={getComposerModel(sources as any)}>
            <ComposerDraftContext.Provider value={getComposerDraft(sources as any)}>
              <ComposerToolsContext.Provider value={getComposerTools(sources as any)}>
                <MessageActionsContext.Provider value={getMessageActions(sources as any)}>
                  <ChatHeaderActionsContext.Provider value={getChatHeaderActions(sources as any)}>
                    <MessageSelectionContext.Provider value={getMessageSelection(sources as any)}>
                      <ChatPanelsContext.Provider value={getChatPanels(sources as any)}>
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
