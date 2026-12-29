import { EqualsIcon } from "../../shared/icons/EqualsIcon.tsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { BookmarkBookIcon } from "../../shared/icons/BookmarkBookIcon.tsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.tsx";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.tsx";
import { PencilLineIcon } from "../../shared/icons/PencilLineIcon.tsx";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";
import { ChecklistFilledIcon } from "../../shared/icons/ChecklistFilledIcon.tsx";
import { LightbulbIcon } from "../../shared/icons/LightbulbIcon.tsx";
import { StackedCopyIcon } from "../../shared/icons/StackedCopyIcon.tsx";
import { EraserIcon } from "../../shared/icons/EraserIcon.tsx";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.tsx";
import { ClockDottedIcon } from "../../shared/icons/ClockDottedIcon.tsx";
import { ReturnArrowIcon } from "../../shared/icons/ReturnArrowIcon.tsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";
import { MicrophoneIcon } from "../../shared/icons/MicrophoneIcon.tsx";

export const messageActions = [
  {
    id: "list-more",
    label: "List More",
    note: {
      id: "This will only appear if the AI response includes a list of items.",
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
      id: "Open a panel to quickly browse old messages in a conversation",
    },
    icon: SearchIcon,
    dataElementID: "minimap-button",
  },
  {
    id: "share",
    label: "Share",
    icon: ShareNodesIcon,
    dataElementID: "share-button",
  },
  {
    id: "reset-chat",
    label: "Reset Chat",
    note: {
      id: "Revert to the start of the chat and edit the message without creating a new one",
    },
    icon: ReturnArrowIcon,
    dataElementID: "reset-chat-button",
  },
  {
    id: "clear-context",
    label: "Clear Context",
    note: {
      id: "Make the AI forget all the previous messages in the current chat, you can chat with it like a new conversation",
    },
    icon: EraserIcon,
    dataElementID: "clear-context-button",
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
    icon: ChecklistFilledIcon,
    dataElementID: "select-mode-button",
  },
];

export const COMPOSER_ACTIONS = [
  {
    id: "open-ai-characters",
    title: "AI Agents",
    titleMsg: {
      id: "AI Agents",
    },
    icon: ChatbotIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-prompt-library",
    title: "Prompt Library",
    titleMsg: {
      id: "Prompt Library",
    },
    icon: BookmarkBookIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-output-settings",
    title: "Style & Instructions",
    titleMsg: {
      id: "Style & Instructions",
    },
    icon: MagicWandIcon,
    defaultUnpinned: true,
  },
  {
    id: "upload-files",
    title: "Upload Files",
    titleMsg: {
      id: "Upload Files",
    },
    icon: PaperclipIcon,
  },
  {
    id: "voice-input",
    title: "Send Audio",
    titleMsg: {
      id: "Send Audio",
    },
    icon: MicrophoneIcon,
    shortcutID: "openVoiceInput",
  },
  {
    id: "open-editor",
    title: "Open Editor",
    titleMsg: {
      id: "Open Editor",
    },
    icon: PencilLineIcon,
    defaultUnpinned: true,
  },
  {
    id: "toggle-kb",
    title: "Knowledge Base",
    titleMsg: {
      id: "Knowledge Base",
    },
    icon: StackedCopyIcon,
    isToggle: true,
    defaultUnpinned: true,
  },
  {
    id: "toggle-thinking",
    title: "Thinking Mode",
    titleMsg: {
      id: "Thinking Mode",
    },
    icon: LightbulbIcon,
    isToggle: true,
  },
  {
    id: "toggle-background-mode",
    title: "Background Mode",
    titleMsg: {
      id: "Background Mode",
    },
    icon: ClockDottedIcon,
    note: {
      id: "Run long running tasks asynchronously in the background. Suitable for reasoning models can take several minutes to solve complex problems. You can close the app and return later to check the progress. Plugins and queued messages are not supported in background mode.",
    },
    isToggle: true,
    defaultUnpinned: true,
  },
];

export const DEFAULT_HIDDEN_COMPOSER_ACTIONS = COMPOSER_ACTIONS.filter(
  (item) => item.defaultUnpinned,
).map((item) => item.id);
