import { ChatStorageSection11, ChatStorageSection12, ClockSearchAndUtilityIconsSection1, ClockSearchAndUtilityIconsSection6, NanoIdAndIconSection1, ClockSearchAndUtilityIconsSection5, ChatStorageSection13, ClockSearchAndUtilityIconsSection2 } from "../ChatUtilities.jsx";
export function createMessageActions() {
  return [{
    id: "list-more",
    label: "List More",
    note: {
      id: "wppqhq"
    },
    icon: ChatStorageSection11.f,
    dataElementID: "list-more-button"
  }, {
    id: "regenerate",
    label: "Regenerate",
    icon: ChatStorageSection12.f,
    buttonStyle: "focus-visible:outline-offset-2 focus-visible:outline-blue-600 text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600",
    dataElementID: "regenerate-button"
  }, {
    id: "minimap",
    label: "Search In Chat",
    note: {
      id: "DKi2BK"
    },
    icon: ClockSearchAndUtilityIconsSection1.f,
    dataElementID: "minimap-button"
  }, {
    id: "share",
    label: "Share",
    icon: ClockSearchAndUtilityIconsSection6.f,
    dataElementID: "share-button"
  }, {
    id: "reset-chat",
    label: "Reset Chat",
    note: {
      id: "6BoYGs"
    },
    icon: NanoIdAndIconSection1.f,
    dataElementID: "reset-chat-button",
    defaultUnpinned: !0
  }, {
    id: "clear-context",
    label: "Clear Context",
    note: {
      id: "YCWpuE"
    },
    icon: ClockSearchAndUtilityIconsSection5.f,
    dataElementID: "clear-context-button",
    defaultUnpinned: !0
  }, {
    id: "new-chat",
    label: "New Chat",
    icon: ChatStorageSection13.f,
    dataElementID: "new-chat-button"
  }, {
    id: "select-mode",
    label: "Select Mode",
    icon: ClockSearchAndUtilityIconsSection2.f,
    dataElementID: "select-mode-button",
    defaultUnpinned: !0
  }];
}
