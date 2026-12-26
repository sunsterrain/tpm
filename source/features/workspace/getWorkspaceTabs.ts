import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.jsx";
import { UserGroupIcon } from "../../shared/icons/UserGroupIcon.jsx";
import { BookIcon } from "../../shared/icons/BookIcon.jsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";

import { BlocksIcon } from "../../shared/icons/BlocksIcon.jsx";
import { ProcessorChipIcon } from "../../shared/icons/ProcessorChipIcon.jsx";
import { NetworkNodesIcon } from "../../shared/icons/NetworkNodesIcon.jsx";
import { NetworkNodesFilledIcon } from "../../shared/icons/NetworkNodesFilledIcon.jsx";
import { UserGroupFilledIcon } from "../../shared/icons/UserGroupFilledIcon.jsx";
import { GearIcon } from "../../shared/icons/GearIcon.jsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.jsx";
import { ChipIcon } from "../providers/ChipIcon.jsx";

import { BookmarkBookFilledIcon } from "../../shared/icons/BookmarkBookFilledIcon.jsx";
import { ChatBubbleDotsIcon } from "../../shared/icons/ChatBubbleDotsIcon.jsx";
import { RobotChatIcon } from "../../shared/icons/RobotChatIcon.jsx";
import { BookmarkBookIcon } from "../../shared/icons/BookmarkBookIcon.jsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { ChatBubbleIcon } from "../../shared/icons/ChatBubbleIcon.jsx";

/** The tabs of the workspace bar that this workspace and this user can see, in order. */
export function getWorkspaceTabs({
  expandedMode,
  currentTab,
  hostConfig,
  showAgentsTab,
  onNewChatRequested,
  onOpenSidebar,
  onClickChat,
  setOpenCharacterList,
  setOpenPrompts,
  openPluginsSettings,
  setOpenGlobalModelSettings,
  onClickFiles,
  onClickMemories,
  onClickTeams,
  onClickSettings,
}: {
  expandedMode: any;
  currentTab: string;
  hostConfig: any;
  showAgentsTab: any;
  onNewChatRequested: (...args: any[]) => any;
  onOpenSidebar: (...args: any[]) => any;
  onClickChat: (...args: any[]) => any;
  setOpenCharacterList: (value: any) => void;
  setOpenPrompts: (value: any) => void;
  openPluginsSettings: (...args: any[]) => any;
  setOpenGlobalModelSettings: (value: any) => void;
  onClickFiles: (...args: any[]) => any;
  onClickMemories: (...args: any[]) => any;
  onClickTeams: (...args: any[]) => any;
  onClickSettings: (...args: any[]) => any;
}) {
  const isMemoryEnabled = isChatFeatureEnabled("useMemory", hostConfig.chatFeatures);
  return [
    {
      icon: PlusIcon,
      label: CoreI18n._({
        id: "hIQkLb" /* New chat */,
      }),
      onClick: onNewChatRequested,
      elementID: "new-chat-button-in-side-bar",
      hidden: expandedMode,
    },
    {
      icon: ChatBubbleIcon,
      label: CoreI18n._({
        id: "yMBvq0" /* Chats */,
      }),
      onClick: () => {
        onClickChat?.();
        onOpenSidebar?.();
      },
      elementID: "workspace-tab-search-chats",
      hidden: expandedMode,
    },
    {
      icon: ChatBubbleIcon,
      activeIcon: ChatBubbleDotsIcon,
      label: CoreI18n._({
        id: "yMBvq0" /* Chats */,
      }),
      onClick: onClickChat,
      active: currentTab === "chat",
      elementID: "workspace-tab-chat",
      hidden: !expandedMode,
    },
    showAgentsTab && {
      icon: ChatbotIcon,
      activeIcon: RobotChatIcon,
      label: CoreI18n._({
        id: "Wl6dAR" /* Agents */,
      }),
      onClick: () => setOpenCharacterList(true),
      active: currentTab === "agents",
      elementID: "workspace-tab-agents",
    },
    isChatFeatureEnabled("promptLibrary", hostConfig.chatFeatures) && {
      icon: BookmarkBookIcon,
      activeIcon: BookmarkBookFilledIcon,
      label: CoreI18n._({
        id: "h90C1s" /* Prompts */,
      }),
      onClick: () => setOpenPrompts(true),
      active: currentTab === "prompts",
      elementID: "workspace-tab-prompts",
    },
    isChatFeatureEnabled("usePlugins", hostConfig.chatFeatures) && {
      icon: BlocksIcon,
      activeIcon: ModularGridIcon,
      label: CoreI18n._({
        id: "LsrvRK" /* Plugins */,
      }),
      onClick: () => openPluginsSettings(true),
      active: currentTab === "plugins",
      elementID: "workspace-tab-plugins",
    },
    isChatFeatureEnabled("modelSettings", hostConfig.chatFeatures) && {
      icon: ChipIcon,
      activeIcon: ProcessorChipIcon,
      label: CoreI18n._({
        id: "7ztXIW" /* Models */,
      }),
      onClick: () => setOpenGlobalModelSettings(true),
      active: currentTab === "models",
      elementID: "workspace-tab-models",
    },
    !(hostConfig.managed && !hostConfig.allowUserAPIKey) && {
      icon: NetworkNodesIcon,
      activeIcon: NetworkNodesFilledIcon,
      label: CoreI18n._({
        id: "qAtAKZ" /* KB */,
      }),
      onClick: onClickFiles,
      active: currentTab === "files",
    },
    isMemoryEnabled && {
      icon: BookIcon,
      activeIcon: BookmarkRibbonIcon,
      label: CoreI18n._({
        id: "RZ3eLt" /* Memory */,
      }),
      onClick: onClickMemories,
      active: currentTab === "memories",
    },
    !(hostConfig.managed || hostConfig?.hosted) && {
      icon: UserGroupIcon,
      activeIcon: UserGroupFilledIcon,
      label: CoreI18n._({
        id: "h7XMSb" /* Teams */,
      }),
      onClick: onClickTeams,
      active: currentTab === "teams",
      elementID: "workspace-tab-teams",
    },

    {
      icon: SettingsGearIcon,
      activeIcon: GearIcon,
      label: CoreI18n._({
        id: "Ip8Za6" /* Settings */,
      }),
      onClick: onClickSettings,
      active: currentTab === "settings",
      elementID: "workspace-tab-settings",
    },
  ].filter(Boolean);
}
