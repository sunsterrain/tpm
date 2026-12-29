import type { WorkspaceDialogs } from "./useWorkspaceDialogState.ts";
import type { WorkspaceLicense } from "./useWorkspaceLicenseState.ts";
import type { WorkspaceChatState } from "./useWorkspaceChatState.ts";
import type { WorkspaceAccount } from "./useWorkspaceAccount.ts";
import { type Dispatch, type SetStateAction, useCallback, useMemo } from "react";
import type { Agent, Plugin, Chat, HostConfig } from "../../../shared/types";
import { shareTypes } from "../../backup/dataTypes.ts";
import { hasPlanFeature } from "../../account/license.ts";
import { isChatFeatureEnabled } from "../../chat/chatFeatures.ts";
import { exportChats } from "../actions/exportChats.tsx";

export function useWorkspaceActions({
  dialogs,
  license,
  chatState,
  account,
  isFirstMessageLink,
  clearFirstMessageQuery,
  mergeUpdatedChats,
  updateCurrentTab,
  hostConfig,
  systemCharacters,
  serverHostConfig,
  setChatIDToShare,
  setSharedLinksKey,
  setInitialType,
  setPlugin,
  decryptPassword,
}: {
  dialogs: WorkspaceDialogs;
  license: WorkspaceLicense;
  chatState: WorkspaceChatState;
  account: WorkspaceAccount;
  isFirstMessageLink: () => boolean;
  clearFirstMessageQuery: () => void;
  mergeUpdatedChats: (updatedChats: Record<string, Chat>) => void;
  updateCurrentTab: (currentTab: string) => void;
  hostConfig: HostConfig;
  systemCharacters: Agent[];
  serverHostConfig: HostConfig;
  setChatIDToShare: (value: string) => void;
  setSharedLinksKey: Dispatch<SetStateAction<number>>;
  setInitialType: (value: string | null) => void;
  setPlugin: (value: Plugin) => void;
  decryptPassword: string;
}) {
  const {
    setIsSpeechSettingsDialogOpen,
    setIsWellDoneCardVisible,
    setIsManageSharedLinksOpen,
    setIsLicenseReminderDialogOpen,
    setIsAdminAuthDialogOpen,
    setIsPluginsOpen,
  } = dialogs;
  const {
    lastLicenseReminderAt,
    lastVerifiedToken,
    licensePayload,
    licenseVerified,
    setLastLicenseReminderAt,
  } = license;
  const { chatStoreRef } = chatState;
  const { scheduleSync } = account;
  const remindUnlicensedUse = useCallback(() => {
    const elapsedSeconds = Math.floor((Date.now() - lastLicenseReminderAt) / 1000);
    if (licenseVerified === false && elapsedSeconds > 120) {
      setIsLicenseReminderDialogOpen(true);
      setLastLicenseReminderAt(Date.now());
    }
  }, [lastLicenseReminderAt, licenseVerified]);
  const handleElapsedTime = useCallback(
    (elapsedSeconds: any) => {
      if (elapsedSeconds > 3) {
        remindUnlicensedUse();
      }
      if (isFirstMessageLink() && elapsedSeconds > 0) {
        setIsWellDoneCardVisible(true);
        clearFirstMessageQuery();
      }
    },
    [clearFirstMessageQuery, remindUnlicensedUse],
  );
  const openAdminAuthDialog = () => {
    setIsAdminAuthDialogOpen(true);
  };
  const handleOpenManageSharedLinks = (shareType?: string) => {
    const isShareType = Object.values(shareTypes).includes(shareType!);
    setInitialType(isShareType ? shareType! : null);
    if (isShareType) {
      setSharedLinksKey((previousCount: number) => previousCount + 1);
    }
    setIsManageSharedLinksOpen(true);
  };
  const updateChatID = useCallback((chatID: string) => {
    setChatIDToShare(chatID);
  }, []);
  const handleExportChats = useCallback(
    (chatIDs: string[]) =>
      exportChats(
        {
          chatStoreRef,
          serverHostConfig,
        },
        chatIDs,
      ),
    [serverHostConfig],
  );
  const handleSearchChats = useCallback(
    async (query: string, options: Record<string, any>) =>
      await chatStoreRef.current.searchChats(query, options),
    [],
  );
  const handleSpeechSettingClick = useCallback(() => {
    setIsSpeechSettingsDialogOpen(true);
  }, []);
  const openPlugins = useCallback((plugin: Plugin) => {
    if (plugin) {
      setIsPluginsOpen(true);
      setPlugin(plugin);
    } else updateCurrentTab("plugins");
  }, []);
  const moveChatsToFolder = useCallback(
    async (items: string[], folderID: string) => {
      mergeUpdatedChats(
        await chatStoreRef.current.bulkUpdateChatFields(
          items.reduce((accumulator: any, item: any) => {
            accumulator[item] = {
              folderID,
              updatedAt: new Date(),
              syncedAt: null,
            };
            return accumulator;
          }, {}),
        ),
      );
      scheduleSync();
    },
    [scheduleSync, mergeUpdatedChats],
  );
  const hasManaged = useCallback(
    (feature: string) => !!hostConfig.managed || hasPlanFeature(feature, licensePayload),
    [licensePayload, hostConfig],
  );
  const orgForcedCharacter = hostConfig.defaultCharacterID
    ? systemCharacters.find(
        (systemCharacter: Agent) => systemCharacter.id === hostConfig.defaultCharacterID,
      )
    : undefined;
  const isWorkspaceBarEnabled = isChatFeatureEnabled("showWorkspaceBar", hostConfig.chatFeatures);
  const licenseContext = useMemo(
    () => ({
      serverHostConfig,
      licensePayload,
      userCanUse: hasManaged,
      lastVerifiedToken,
      userDataStoreRef: chatStoreRef,
      decryptPassword,
    }),
    [serverHostConfig, licensePayload, hasManaged, lastVerifiedToken, decryptPassword],
  );
  return {
    handleExportChats,
    handleOpenManageSharedLinks,
    openAdminAuthDialog,
    isChatFeatureEnabledResult: isWorkspaceBarEnabled,
    handleElapsedTime,
    updateChatID,
    handleSearchChats,
    handleSpeechSettingClick,
    openPlugins,
    moveChatsToFolder,
    orgForcedCharacter,
    licenseContext,
  };
}
