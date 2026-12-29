import type { Dispatch, SetStateAction } from "react";
import type { Agent, Plugin } from "../../../shared/types";
import { useCallback, useMemo } from "react";
import { shareTypes } from "../../backup/dataTypes.ts";
import { hasPlanFeature } from "../../account/license.ts";
import { isChatFeatureEnabled } from "../../chat/chatFeatures.ts";
import { exportChats } from "../actions/exportChats.tsx";
import type { Chat, HostConfig, LicensePayload } from "../../../shared/types";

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
  isFirstMessageLink: () => boolean;
  clearFirstMessageQuery: () => void;
  mergeUpdatedChats: (updatedChats: Chat[]) => void;
  updateCurrentTab: (currentTab: string) => void;
  chatStoreRef: { current: any };
  lastLicenseReminderAt: number;
  hostConfig: HostConfig;
  systemCharacters: Agent[];
  lastVerifiedToken: any;
  licensePayload: LicensePayload;
  licenseVerified: boolean | null;
  scheduleSync: () => void;
  serverHostConfig: HostConfig;
  setChatIDToShare: (value: string) => void;
  setSharedLinksKey: Dispatch<SetStateAction<number>>;
  setLastLicenseReminderAt: Dispatch<SetStateAction<number>>;
  setIsSpeechSettingsDialogOpen: Dispatch<SetStateAction<boolean>>;
  setIsWellDoneCardVisible: Dispatch<SetStateAction<boolean>>;
  setIsManageSharedLinksOpen: Dispatch<SetStateAction<boolean>>;
  setIsLicenseReminderDialogOpen: Dispatch<SetStateAction<boolean>>;
  setIsAdminAuthDialogOpen: Dispatch<SetStateAction<boolean>>;
  setInitialType: (value: string | null) => void;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  setPlugin: (value: Plugin) => void;
  decryptPassword: string;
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
      setIsOpen(true);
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
