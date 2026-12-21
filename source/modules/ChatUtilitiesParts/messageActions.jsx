import "../ChatUtilities.jsx";
import { ClockSearchAndUtilityIcons_f6 } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ChatStorage_f4 } from "../ChatStorage.jsx";
import { ClockSearchAndUtilityIcons_f3 } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { NanoIdAndIcon_f2 } from "../icons/NanoIdAndIcon.jsx";
import { ClockSearchAndUtilityIcons_f2 } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ClockSearchAndUtilityIcons_f7 } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ChatStorage_f5 } from "../ChatStorage.jsx";
import { ChatStorage_f6 } from "../ChatStorage.jsx";
export function createMessageActions() {
  return [{
    id: "list-more",
    label: "List More",
    note: {
      id: "wppqhq"
    },
    icon: ChatStorage_f6,
    dataElementID: "list-more-button"
  }, {
    id: "regenerate",
    label: "Regenerate",
    icon: ChatStorage_f5,
    buttonStyle: "focus-visible:outline-offset-2 focus-visible:outline-blue-600 text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600",
    dataElementID: "regenerate-button"
  }, {
    id: "minimap",
    label: "Search In Chat",
    note: {
      id: "DKi2BK"
    },
    icon: ClockSearchAndUtilityIcons_f7,
    dataElementID: "minimap-button"
  }, {
    id: "share",
    label: "Share",
    icon: ClockSearchAndUtilityIcons_f2,
    dataElementID: "share-button"
  }, {
    id: "reset-chat",
    label: "Reset Chat",
    note: {
      id: "6BoYGs"
    },
    icon: NanoIdAndIcon_f2,
    dataElementID: "reset-chat-button",
    defaultUnpinned: !0
  }, {
    id: "clear-context",
    label: "Clear Context",
    note: {
      id: "YCWpuE"
    },
    icon: ClockSearchAndUtilityIcons_f3,
    dataElementID: "clear-context-button",
    defaultUnpinned: !0
  }, {
    id: "new-chat",
    label: "New Chat",
    icon: ChatStorage_f4,
    dataElementID: "new-chat-button"
  }, {
    id: "select-mode",
    label: "Select Mode",
    icon: ClockSearchAndUtilityIcons_f6,
    dataElementID: "select-mode-button",
    defaultUnpinned: !0
  }];
}
