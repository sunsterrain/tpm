import type { Agent, Plugin } from "../../../shared/types";
import { useServerHostConfig } from "../../../services/api/serverHostConfig.ts";
import { useCallback, useMemo, useState } from "react";
import { useDeletedMemoryIDs } from "../../agents/agentPreferences.ts";
import { useExtensionURLs } from "../../settings/appPreferences.ts";
import { useRemindBackupDone } from "../../backup/syncPreferences.ts";
import { useEnabledPluginsMap, useActivatePlugins } from "../../plugins/pluginPreferences.ts";
import { useProviders } from "../../providers/useProviders.ts";
import { useGenerator } from "../../chat/generation/useGenerator.ts";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { useScreenWakeLock } from "../../../services/browser/useScreenWakeLock.ts";
import { useUserMemories } from "../../../services/sync/useUserMemories.ts";
import { useRouter } from "next/router";
import { useExitIntent } from "use-exit-intent";
import { useTheme } from "../../../application/useTheme.ts";
import { useUserCharacters } from "../../agents/useUserCharacters.ts";
import { useWorkspaceDialogState } from "./useWorkspaceDialogState.ts";
import { useWorkspaceLicenseState } from "./useWorkspaceLicenseState.ts";
import { useWorkspaceChatState } from "./useWorkspaceChatState.ts";
import { useWorkspaceAccount } from "./useWorkspaceAccount.ts";
import { useWorkspaceSession } from "./useWorkspaceSession.ts";
import { useWorkspaceChatItemActions } from "./useWorkspaceChatItemActions.ts";
import { useWorkspaceActions } from "./useWorkspaceActions.ts";

export function useChatWorkspaceView() {
  const serverHostConfig = useServerHostConfig()!;
  const requiresManagedProvider = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  const { hasValidActiveProvider } = useProviders();
  const { createGenerator } = useGenerator();
  const { getModelInfo } = useInstalledModels();
  const dialogs = useWorkspaceDialogState();
  const license = useWorkspaceLicenseState(serverHostConfig);
  const chatState = useWorkspaceChatState();
  const account = useWorkspaceAccount(serverHostConfig);
  const [isWorkspaceReady, setIsWorkspaceReady] = useState(false);
  const [initialType, setInitialType] = useState<string | null>(null);
  const [sharedLinksKey, setSharedLinksKey] = useState(0);
  const [hostConfig, setHostConfig] = useState(
    serverHostConfig || {
      hosted: false,
    },
  );
  const [showNotification, setShowNotification] = useState(false);
  const [cloudStorageExceededData, setCloudStorageExceededData] = useState<any>(null);
  const [globalLoading, setGlobalLoading] = useState<Record<string, any>>({});
  useScreenWakeLock(Object.keys(globalLoading).length > 0);
  const { setUserMemories } = useUserMemories();
  const [, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const [initialGithubUrl, setInitialGithubUrl] = useState<string | null>(null);
  const router = useRouter();
  const query = router.query;
  const [importedData, setImportedData] = useState<any>(null);
  const { registerHandler, unsubscribe } = useExitIntent();
  const { isDarkMode, setThemeMode } = useTheme();
  const [, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [, setActivatePlugins] = useActivatePlugins(true);
  const [areThirdPartyCookiesBlocked, setAreThirdPartyCookiesBlocked] = useState(false);
  const [isInsecureOrigin, setIsInsecureOrigin] = useState(false);
  const [plugin, setPlugin] = useState<Plugin | null>(null);
  const [extensionURLs] = useExtensionURLs([]);
  const [target, setTarget] = useState<string | null>(null);
  const openAccountSecurity = useCallback(
    (nextOpen: boolean) => setTarget(nextOpen ? "security" : null),
    [],
  );
  const [remindBackupDone] = useRemindBackupDone(false);
  const [decryptPassword, setDecryptPassword] = useState("");
  const [character, setCharacter] = useState<Agent | null>(null);
  const [userCharacters] = useUserCharacters(null);
  const systemCharacters = useMemo(
    () => hostConfig.systemCharacters || [],
    [hostConfig.systemCharacters],
  );
  const [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] = useState<any>(null);
  const [chatIDToShare, setChatIDToShare] = useState<string | null>(null);
  const findCharacterByID = useCallback(
    (agentID: string) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find((item) => item.id === agentID),
    [userCharacters, systemCharacters],
  );
  const [characterFromLink, setCharacterFromLink] = useState(
    query?.agent ? findCharacterByID(query.agent as string) : null,
  );
  const [showFirstMsgTooltip, setShowFirstMsgTooltip] = useState(false);
  const [initialChatSystemMessage, setInitialChatSystemMessage] = useState("");
  const workspaceSession = useWorkspaceSession({
    dialogs,
    license,
    chatState,
    account,
    setDeletedMemoryIDs,
    extensionURLs,
    findCharacterByID,
    hasValidActiveProvider,
    hostConfig,
    isDarkMode,
    router,
    query,
    registerHandler,
    remindBackupDone,
    requiresManagedProvider,
    serverHostConfig,
    setActivatePlugins,
    setEnabledPluginsMap,
    setIsWorkspaceReady,
    setAreThirdPartyCookiesBlocked,
    setIsInsecureOrigin,
    setHostConfig,
    setInitialGithubUrl,
    setShowFirstMsgTooltip,
    setShowNotification,
    setCharacterFromLink,
    setThemeMode,
    setUserMemories,
    characterFromLink,
    unsubscribe,
  });
  const chatItemActions = useWorkspaceChatItemActions({
    dialogs,
    chatState,
    account,
    updateChatFields: workspaceSession.chatActions.updateChatFields,
    openChat: workspaceSession.openChat,
    mergeUpdatedChats: workspaceSession.workspaceData.mergeUpdatedChats,
    setChatsArchived: workspaceSession.workspaceData.setChatsArchived,
    handleNewChatRequested: workspaceSession.chatActions.handleNewChatRequested,
  });
  const workspaceActions = useWorkspaceActions({
    dialogs,
    license,
    chatState,
    account,
    isFirstMessageLink: workspaceSession.isFirstMessageLink,
    clearFirstMessageQuery: workspaceSession.clearFirstMessageQuery,
    mergeUpdatedChats: workspaceSession.workspaceData.mergeUpdatedChats,
    updateCurrentTab: workspaceSession.chatActions.updateCurrentTab,
    hostConfig,
    systemCharacters,
    serverHostConfig,
    setChatIDToShare,
    setSharedLinksKey,
    setInitialType,
    setPlugin,
    decryptPassword,
  });
  return {
    ...dialogs,
    ...license,
    ...chatState,
    ...account,
    character,
    chatIDToShare,
    sharedLinksKey,
    createGenerator,
    currentOpenProjectSettingsPopup,
    cloudStorageExceededData,
    importedData,
    findCharacterByID,
    isWorkspaceReady,
    areThirdPartyCookiesBlocked,
    isInsecureOrigin,
    getModelInfo,
    globalLoading,
    workspaceActions,
    workspaceSession,
    hasValidActiveProvider,
    hostConfig,
    initialChatSystemMessage,
    initialGithubUrl,
    initialType,
    router,
    chatItemActions,
    plugin,
    requiresManagedProvider,
    serverHostConfig,
    setCharacter,
    setChatIDToShare,
    setCurrentOpenProjectSettingsPopup,
    setCloudStorageExceededData,
    setImportedData,
    setGlobalLoading,
    setInitialChatSystemMessage,
    setInitialGithubUrl,
    setShowFirstMsgTooltip,
    setShowNotification,
    setTarget,
    setDecryptPassword,
    showFirstMsgTooltip,
    showNotification,
    target,
    characterFromLink,
    userCharacters,
    openAccountSecurity,
  };
}

export type ChatWorkspaceView = ReturnType<typeof useChatWorkspaceView>;
