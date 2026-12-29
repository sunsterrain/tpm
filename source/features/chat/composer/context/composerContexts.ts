import { createContext, useContext } from "react";
import type {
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

/*
 * The composer hands its state to the parts of the chat screen through these
 * contexts, one per responsibility, so the layout components in between do not
 * have to pass it along. ComposerProviders sets them all, once per open chat.
 */
function createComposerContext<Value>(name: string) {
  const Context = createContext<Value | null>(null);
  Context.displayName = name;
  function useComposerContext() {
    const value = useContext(Context);
    if (!value) {
      throw new Error(`${name} is read outside ComposerProviders`);
    }
    return value;
  }
  return [Context, useComposerContext] as const;
}

/** What the workspace and its owner allow, and what they supply. */
export const [WorkspaceOptionsContext, useWorkspaceOptions] =
  createComposerContext<ReturnType<typeof getWorkspaceOptions>>("WorkspaceOptions");

/** What the page around the chat can do: open its own screens, change the chat list, start chats. */
export const [ChatPageActionsContext, useChatPageActions] =
  createComposerContext<ReturnType<typeof getChatPageActions>>("ChatPageActions");

/** The open chat: who it is, its messages and what is being written in it. */
export const [ChatSessionContext, useChatSession] =
  createComposerContext<ReturnType<typeof getChatSession>>("ChatSession");

/** The model and character that answer, and their parameters. */
export const [ComposerModelContext, useComposerModel] =
  createComposerContext<ReturnType<typeof getComposerModel>>("ComposerModel");

/** The message being written: its text, attachments, editing state and sending. */
export const [ComposerDraftContext, useComposerDraft] =
  createComposerContext<ReturnType<typeof getComposerDraft>>("ComposerDraft");

/** The buttons and menus around the text box. */
export const [ComposerToolsContext, useComposerTools] =
  createComposerContext<ReturnType<typeof getComposerTools>>("ComposerTools");

/** What can be done to a message or to a model's answer. */
export const [MessageActionsContext, useMessageActions] =
  createComposerContext<ReturnType<typeof getMessageActions>>("MessageActions");

/** What can be done to the chat as a whole. */
export const [ChatHeaderActionsContext, useChatHeaderActions] =
  createComposerContext<ReturnType<typeof getChatHeaderActions>>("ChatHeaderActions");

/** Selecting several messages and acting on them together. */
export const [MessageSelectionContext, useMessageSelection] =
  createComposerContext<ReturnType<typeof getMessageSelection>>("MessageSelection");

/** The panels and dialogs that open over or beside the chat. */
export const [ChatPanelsContext, useChatPanels] =
  createComposerContext<ReturnType<typeof getChatPanels>>("ChatPanels");
