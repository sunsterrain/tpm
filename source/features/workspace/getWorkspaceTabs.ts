import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";
import { UserGroupIcon } from "../../shared/icons/UserGroupIcon.tsx";
import { BookIcon } from "../../shared/icons/BookIcon.tsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";

import { BlocksIcon } from "../../shared/icons/BlocksIcon.tsx";
import { ProcessorChipIcon } from "../../shared/icons/ProcessorChipIcon.tsx";
import { NetworkNodesIcon } from "../../shared/icons/NetworkNodesIcon.tsx";
import { NetworkNodesFilledIcon } from "../../shared/icons/NetworkNodesFilledIcon.tsx";
import { UserGroupFilledIcon } from "../../shared/icons/UserGroupFilledIcon.tsx";
import { GearIcon } from "../../shared/icons/GearIcon.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";
import { ChipIcon } from "../providers/ChipIcon.tsx";

import { BookmarkBookFilledIcon } from "../../shared/icons/BookmarkBookFilledIcon.tsx";
import { ChatBubbleDotsIcon } from "../../shared/icons/ChatBubbleDotsIcon.tsx";
import { RobotChatIcon } from "../../shared/icons/RobotChatIcon.tsx";
import { BookmarkBookIcon } from "../../shared/icons/BookmarkBookIcon.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { ChatBubbleIcon } from "../../shared/icons/ChatBubbleIcon.tsx";
import type { HostConfig } from "../../shared/types";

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
  expandedMode: boolean;
  currentTab: string;
  hostConfig: HostConfig;
  showAgentsTab: boolean;
  onNewChatRequested: () => void;
  onOpenSidebar: (...args: any[]) => any;
  onClickChat: (...args: any[]) => any;
  setOpenCharacterList: (value: boolean) => void;
  setOpenPrompts: (value: boolean) => void;
  openPluginsSettings: (...args: any[]) => any;
  setOpenGlobalModelSettings: (value: boolean) => void;
  onClickFiles: () => void;
  onClickMemories: () => void;
  onClickTeams: () => void;
  onClickSettings: () => void;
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
