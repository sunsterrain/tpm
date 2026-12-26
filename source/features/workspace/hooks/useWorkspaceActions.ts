import type { Agent, Plugin } from "../../../shared/types";
import { useCallback, useMemo } from "react";
import { shareTypes } from "../../backup/dataTypes.ts";
import { hasPlanFeature } from "../../account/license.ts";
import { isChatFeatureEnabled } from "../../chat/chatFeatures.ts";
import { exportChats } from "../actions/exportChats.jsx";

export function useWorkspaceActions({
  isFirstMessageLink,
  clearFirstMessageQuery,
  mergeUpdatedChats,
  updateCurrentTab,
  chatStoreRef,
  lastLicenseReminderAt,
  hostConfig,
  systemCharacters,
  lastVerifiedToken,
  licensePayload,
  licenseVerified,
  scheduleSync,
  serverHostConfig,
  setChatIDToShare,
  setSharedLinksKey,
  setLastLicenseReminderAt,
  setIsSpeechSettingsDialogOpen,
  setIsWellDoneCardVisible,
  setIsManageSharedLinksOpen,
  setIsLicenseReminderDialogOpen,
  setIsAdminAuthDialogOpen,
  setInitialType,
  setIsOpen,
  setPlugin,
  decryptPassword,
}: {
  isFirstMessageLink: (...args: any[]) => any;
  clearFirstMessageQuery: (...args: any[]) => any;
  mergeUpdatedChats: any;
  updateCurrentTab: (...args: any[]) => any;
  chatStoreRef: { current: any };
  lastLicenseReminderAt: any;
  hostConfig: any;
  systemCharacters: Agent[];
  lastVerifiedToken: any;
  licensePayload: any;
  licenseVerified: any;
  scheduleSync: (...args: any[]) => any;
  serverHostConfig: any;
  setChatIDToShare: (value: any) => void;
  setSharedLinksKey: (value: any) => void;
  setLastLicenseReminderAt: (value: any) => void;
  setIsSpeechSettingsDialogOpen: (value: any) => void;
  setIsWellDoneCardVisible: (value: any) => void;
  setIsManageSharedLinksOpen: (value: any) => void;
  setIsLicenseReminderDialogOpen: (value: any) => void;
  setIsAdminAuthDialogOpen: (value: any) => void;
  setInitialType: (value: any) => void;
  setIsOpen: (value: any) => void;
  setPlugin: (value: any) => void;
  decryptPassword: any;
}) {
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
  const handleOpenManageSharedLinks = (shareType: any) => {
    const isShareType = Object.values(shareTypes).includes(shareType);
    setInitialType(isShareType ? shareType : null);
    if (isShareType) {
      setSharedLinksKey((previousCount: any) => previousCount + 1);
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
    async (query: any, options: Record<string, any>) =>
      await chatStoreRef.current.searchChats(query, options),
    [],
  );
  const handleSpeechSettingClick = useCallback(() => {
    setIsSpeechSettingsDialogOpen(true);
  }, []);
  const openPlugins = useCallback((plugin: Plugin) => {
    if (plugin) {
      setIsOpen(true);
      setPlugin(plugin);
    } else updateCurrentTab("plugins");
  }, []);
  const moveChatsToFolder = useCallback(
    async (items: any, folderID: string) => {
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
    (feature: any) => !!hostConfig.managed || hasPlanFeature(feature, licensePayload),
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
