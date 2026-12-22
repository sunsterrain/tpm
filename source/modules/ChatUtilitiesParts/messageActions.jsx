import "../ChatUtilities.jsx";
import { ChecklistIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { EraserIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ReturnArrowIcon } from "../icons/NanoIdAndIcon.jsx";
import { ShareIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { EqualsIcon } from "../ChatStorage.jsx";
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
