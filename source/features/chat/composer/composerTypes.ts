import type { useChatComposerState } from "./hooks/useChatComposerState.ts";
import type { useActiveChatSettings } from "./hooks/useActiveChatSettings.ts";
import type { useComposerGuards } from "./hooks/useComposerGuards.ts";
import type { useChatGeneration } from "./hooks/useChatGeneration.ts";
import type { useModelSelection } from "./hooks/useModelSelection.ts";
import type { useMessageTextGetters } from "./hooks/useMessageTextGetters.ts";
import type { useChatView } from "./hooks/useChatView.ts";
import type { useMessageEditing } from "./hooks/useMessageEditing.ts";
import type { useComposerSubmission } from "./hooks/useComposerSubmission.ts";
import type { useDraftInsertions } from "./hooks/useDraftInsertions.ts";
import type { useChatActions } from "./hooks/useChatActions.ts";
import type { useResponseActions } from "./hooks/useResponseActions.tsx";
import type { useSelectedMessageActions } from "./hooks/useSelectedMessageActions.ts";
import type { useSelectionHandler } from "./hooks/useSelectionHandler.ts";
import type { useActivePromotion } from "../../marketing/useActivePromotion.ts";
import type { ChatPage } from "./chatPage.ts";

// What each hook behind the composer hands on, named once for the files that receive it.

export type ComposerPage = ChatPage;
export type Composer = ReturnType<typeof useChatComposerState>;
export type ComposerSettings = ReturnType<typeof useActiveChatSettings>;
export type ComposerGuards = ReturnType<typeof useComposerGuards>;
export type ChatGeneration = ReturnType<typeof useChatGeneration>;
export type ModelSelection = ReturnType<typeof useModelSelection>;
export type MessageTextGetters = ReturnType<typeof useMessageTextGetters>;
export type ChatView = ReturnType<typeof useChatView>;
export type MessageEditing = ReturnType<typeof useMessageEditing>;
export type ComposerSubmission = ReturnType<typeof useComposerSubmission>;
export type DraftInsertions = ReturnType<typeof useDraftInsertions>;
export type ChatActions = ReturnType<typeof useChatActions>;
export type ResponseActions = ReturnType<typeof useResponseActions>;
export type SelectedMessageActions = ReturnType<typeof useSelectedMessageActions>;

/** Everything `ChatComposer` puts together; each composer context takes its own part of it. */
export interface ComposerSources {
  page: ComposerPage;
  composer: Composer;
  settings: ComposerSettings;
  guards: ComposerGuards;
  textGetters: MessageTextGetters;
  selection: SelectedMessageActions;
  answers: ResponseActions;
  chatActions: ChatActions;
  view: ChatView;
  modelSelection: ModelSelection;
  generation: ChatGeneration;
  editing: MessageEditing;
  submission: ComposerSubmission;
  draftInsertions: DraftInsertions;
  status: { loading: boolean; agentErrorType: string; agentErrorText: string };
  activePromotion: ReturnType<typeof useActivePromotion>;
  handleComposerSelection: ReturnType<typeof useSelectionHandler>;
  markCompleted: () => void;
}
