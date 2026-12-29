import type { ReactNode, RefObject } from "react";
import type { Agent, Message, Model, Plugin, ToolCall } from "../../../shared/types";

/** The models, agents and plugins the messages can refer to. */
export interface HistoryModels {
  /** The model and the agent for messages that don't name their own. */
  model: string;
  character: Agent;
  allPlugins: Plugin[];
  installedModels: Model[];
  getModelInfo: (modelID: string) => any;
  findCharacterByID: (agentID: string) => any;
  lookupPluginByCallParam: (call: any) => any;
}

/** What to show around the messages. */
export interface HistoryDisplay {
  chatFeatures: any;
  showPlayButton: boolean;
  audioEnabled: boolean;
  showKnowledgeBaseResults: boolean;
  showOpenInCodePen: boolean;
  showMultiResponseInfo: boolean;
}

/** The artifacts made in the chat and which version of each is open. */
export interface HistoryArtifacts {
  artifactsPinned: boolean;
  setArtifactsPinned: (pinned: boolean) => void;
  artifactVersions: Map<string, any>;
  selectArtifact: (messageUUID: string) => void;
  /** Left out for visitors without an account. */
  onShareArtifact?: (...args: any[]) => any;
}

/** Picking several messages at once. */
export interface HistorySelection {
  selectMode: boolean;
  selectedMessageUUIDs: Set<string>;
  setSelectedMessageUUIDs: (update: (selected: Set<string>) => Set<string>) => void;
  /** Left out when this chat's messages can't be picked. */
  onToggleSelectMode?: () => void;
}

/** What the buttons under one message do. */
export interface HistoryMessageActions {
  onDeleteMessage: (...args: any[]) => any;
  onEditMessage: (...args: any[]) => any;
  onPinMessage: (...args: any[]) => any;
  onForkChat: (messageIndex: number, options?: any) => any;
  onSpeechSettingClick: () => void;
  onWebSearchSourcesClick: (...args: any[]) => any;
  onRegenerateMessage: (...args: any[]) => any;
  onRegenerateResponseMessage: (reply: {
    messageUUID: string;
    responseID: string;
    responseMessageUUID: string;
  }) => any;
  onSetMessageThreadIndex: (...args: any[]) => any;
  onExcludeFromContext: (...args: any[]) => any;
  onToolCallClick: (...args: any[]) => any;
  getToolResultMessage: (toolCall: ToolCall) => any;
}

/** What the buttons around several models' answers to one message do. */
export interface HistoryResponseActions {
  getGeneratorByResponseID: (responseID: string) => any;
  onDeleteResponseItem: (...args: any[]) => any;
  onAddFinalizeResponseClicked: (...args: any[]) => any;
  onAddNewResponseClicked: (...args: any[]) => any;
  onResponseReplied: (...args: any[]) => any;
  onShowResponseInfo: (...args: any[]) => any;
  setPrimaryResponse: (...args: any[]) => any;
}

/** Each group must be the same object until something in it changes: the history is memoised. */
export interface MessageHistoryProps {
  messages: Message[];
  loading: boolean;
  deltaMessage: Record<string, any>;
  renderAvatar: (message: any) => ReactNode;
  assistantTitle: string;
  editingIndex: number;
  highlightedMessageIndex: number;
  matchedResponseID?: string;
  chatScrollerRef: RefObject<HTMLDivElement | null>;
  models: HistoryModels;
  display: HistoryDisplay;
  artifacts: HistoryArtifacts;
  selection: HistorySelection;
  messageActions: HistoryMessageActions;
  responseActions: HistoryResponseActions;
}
