import { EqualsIcon } from "../../shared/icons/EqualsIcon.jsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";
import { BookmarkBookIcon } from "../../shared/icons/BookmarkBookIcon.jsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.jsx";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.jsx";
import { PencilLineIcon } from "../../shared/icons/PencilLineIcon.jsx";
import {
  SearchIcon,
  ShareIcon,
  EraserIcon,
  ChecklistIcon,
  StackedCopyIcon,
  LightbulbIcon,
  ClockSearchAndUtilityIcons,
} from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { ReturnArrowIcon } from "../../shared/icons/NanoIdAndIcon.jsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { MicrophoneIcon } from "../../shared/icons/MicrophoneIcon.jsx";

export function createMessageActions() {
  return [
    {
      id: "list-more",
      label: "List More",
      note: {
        id: "wppqhq" /* This will only appear if the AI response includes a list of items. */,
      },
      icon: EqualsIcon,
      dataElementID: "list-more-button",
    },
    {
      id: "regenerate",
      label: "Regenerate",
      icon: RefreshIcon,
      buttonStyle:
        "focus-visible:outline-offset-2 focus-visible:outline-blue-600 text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600",
      dataElementID: "regenerate-button",
    },
    {
      id: "minimap",
      label: "Search In Chat",
      note: {
        id: "DKi2BK" /* Open a panel to quickly browse old messages in a conversation */,
      },
      icon: SearchIcon,
      dataElementID: "minimap-button",
    },
    {
      id: "share",
      label: "Share",
      icon: ShareIcon,
      dataElementID: "share-button",
    },
    {
      id: "reset-chat",
      label: "Reset Chat",
      note: {
        id: "6BoYGs" /* Revert to the start of the chat and edit the message without creating a new one */,
      },
      icon: ReturnArrowIcon,
      dataElementID: "reset-chat-button",
      defaultUnpinned: true,
    },
    {
      id: "clear-context",
      label: "Clear Context",
      note: {
        id: "YCWpuE" /* Make the AI forget all the previous messages in the current chat, you can chat with it lik... */,
      },
      icon: EraserIcon,
      dataElementID: "clear-context-button",
      defaultUnpinned: true,
    },
    {
      id: "new-chat",
      label: "New Chat",
      icon: PlusIcon,
      dataElementID: "new-chat-button",
    },
    {
      id: "select-mode",
      label: "Select Mode",
      icon: ChecklistIcon,
      dataElementID: "select-mode-button",
      defaultUnpinned: true,
    },
  ];
}

export const messageActions = createMessageActions();
export const defaultUnpinnedActions = messageActions
  .filter((messageAction) => messageAction.defaultUnpinned)
  .map((messageAction) => messageAction.id);

export const COMPOSER_ACTIONS = [
  {
    id: "open-ai-characters",
    title: "AI Agents",
    titleMsg: {
      id: "uHkL3b" /* AI Agents */,
    },
    icon: ChatbotIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-prompt-library",
    title: "Prompt Library",
    titleMsg: {
      id: "MqJtNb" /* Prompt Library */,
    },
    icon: BookmarkBookIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-output-settings",
    title: "Style & Instructions",
    titleMsg: {
      id: "WKm6XW" /* Style & Instructions */,
    },
    icon: MagicWandIcon,
    defaultUnpinned: true,
  },
  {
    id: "upload-files",
    title: "Upload Files",
    titleMsg: {
      id: "HAKBY9" /* Upload Files */,
    },
    icon: PaperclipIcon,
  },
  {
    id: "voice-input",
    title: "Send Audio",
    titleMsg: {
      id: "DyDm_B" /* Send Audio */,
    },
    icon: MicrophoneIcon,
    shortcutID: "openVoiceInput",
  },
  {
    id: "open-editor",
    title: "Open Editor",
    titleMsg: {
      id: "-2KIdc" /* Open Editor */,
    },
    icon: PencilLineIcon,
    defaultUnpinned: true,
  },
  {
    id: "toggle-kb",
    title: "Knowledge Base",
    titleMsg: {
      id: "yWH3P0" /* Knowledge Base */,
    },
    icon: StackedCopyIcon,
    isToggle: true,
    defaultUnpinned: true,
  },
  {
    id: "toggle-thinking",
    title: "Thinking Mode",
    titleMsg: {
      id: "3wI2Ns" /* Thinking Mode */,
    },
    icon: LightbulbIcon,
    isToggle: true,
  },
  {
    id: "toggle-background-mode",
    title: "Background Mode",
    titleMsg: {
      id: "jXHzTv" /* Background Mode */,
    },
    icon: ClockSearchAndUtilityIcons,
    note: {
      id: "LBPV2S" /* Run long running tasks asynchronously in the background. Suitable for reasoning models can... */,
    },
    isToggle: true,
    defaultUnpinned: true,
  },
];

export const DEFAULT_HIDDEN_COMPOSER_ACTIONS = COMPOSER_ACTIONS.filter(
  (item) => item.defaultUnpinned,
).map((item) => item.id);
