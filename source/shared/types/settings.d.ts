import type { DateValue } from "./attachment";
import type { CustomModel, ModelParameters } from "./model";

/** What a keyboard shortcut does. Its value is the letter pressed together with the modifier key. */
export type ShortcutAction =
  | "search"
  | "sidebar"
  | "newChat"
  | "resetChat"
  | "regenerate"
  | "share"
  | "clearContext"
  | "togglePlugins"
  | "copyLastMessage"
  | "openVoiceInput"
  | "toggleTempChat";

export interface MemorySettings {
  enableGlobal: boolean;
  enableAgent: boolean;
  enableProject: boolean;
}

/**
 * Everything the user can set, as it is synced between devices. The names are the keys in
 * services/sync/describeSyncedSettings.ts and part of the saved data; the default values are in
 * services/sync/resetUserSettings.ts. In the browser each one is stored on its own, under
 * `TM_use` + the name with a capital.
 */
export interface UserSettings {
  // Look
  fontSize: "small" | "medium" | "large" | "extra" | "2extra";
  contentWidth: number | string;
  sidebarColorHue: number;
  compactSidebarLine: boolean;
  /** Empty means the standard width. */
  sidebarWidth: number | string;
  actionButtonsLabel: boolean;
  /** Ids of the actions kept in the menu instead of on the toolbar. */
  hiddenButtons: string[];
  keyboardShortcuts: Record<ShortcutAction, string>;
  soundMode: boolean;

  // Chats
  streaming: boolean;
  enableEnhancedRendering: boolean;
  automaticTitle: boolean;
  /** An empty model means the model of the chat. */
  titleGenerationSettings: { prompt: string; model: string };
  sideChatSettings: { model: string };
  suggestKeywords: boolean;
  contextSummarySettings: { enabled: boolean; prompt: string };
  finalizeResponseSettings: { prompt: string };
  memorySettings: MemorySettings;
  reopenPreviousChat: boolean;
  /** In hours. Empty means never. */
  autoArchiveOldChats: number | string;
  autoDeleteArchivedChats: number | string;
  customNumberMessagesToLoad: number;
  queueDelaySeconds: number;

  // Models
  /** Model id. */
  defaultModel: string;
  defaultSystemMessage: string;
  defaultModelParameters: Partial<ModelParameters>;
  userInstalledModelIDs: string[];
  /** By model id. */
  modelsSettings: Record<string, Record<string, any>>;
  dismissedNewModelIDs: string[];
  modelPresets: Array<Record<string, any>>;
  customModels: CustomModel[];
  /** By provider id. */
  providerSettings: Record<string, Record<string, any>>;

  // Agents, prompts and plugins
  characterSettings: Record<string, any>;
  pinnedCharacterOrder: string[] | null;
  pinnedCharacterLayout: "list" | (string & {});
  promptSettings: Record<string, any>;
  searchEngine: "google" | (string & {});
  customSearchEngineID: string;
  customSearchAPIKey: string;
  /** By plugin id. */
  userPluginSettings: Record<string, Record<string, any>>;
  pluginPresets: Array<Record<string, any>>;
  extensionURLs: string[];
  userMCPConnections: Array<Record<string, any>>;

  // Account
  userProfiles: Array<Record<string, any>>;
  licenseKey: string;
  latestSeenUpdate: DateValue | null;
  sentFirstMessage: boolean;
  dismissedOnboarding: boolean;
}

export type UserSettingName = keyof UserSettings;

/** How sync saves and applies one setting. */
export interface SyncedSetting<Name extends UserSettingName = UserSettingName> {
  updater: (value: UserSettings[Name]) => void;
  /** The group it belongs to in the user's sync choices. */
  section: string;
  /** Exactly one of the two storage keys is set. */
  localStorageKey?: string;
  indexDBStorageKey?: string;
}

export type SyncedSettings = { [Name in UserSettingName]: SyncedSetting<Name> };
