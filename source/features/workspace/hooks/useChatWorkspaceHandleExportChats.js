import { useCallback, useMemo } from "react";
import { shareTypes } from "../../backup/dataTypes.js";
import { hasPlanFeature } from "../../account/license.js";
import { isChatFeatureEnabled } from "../../chat/chatFeatures.js";
import { exportChats } from "../actions/exportChats.jsx";

export function useChatWorkspaceHandleExportChats({
  hasSendFirstMessage,
  clearFirstMessageQuery,
  recordResultCallback: mergeUpdatedChats,
  updateCurrentTab,
  chatStoreRef,
  lastLicenseReminderAt,
  hostConfig,
  getSystemCharacters,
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
}) {
  const remindUnlicensedUse = useCallback(() => {
    const elapsedSeconds = Math.floor(
      (Date.now() - lastLicenseReminderAt) / 1e3,
    );
    if (licenseVerified === false && elapsedSeconds > 120) {
      setIsLicenseReminderDialogOpen(true);
      setLastLicenseReminderAt(Date.now());
    }
  }, [lastLicenseReminderAt, licenseVerified]);
  const handleElapsedTime = useCallback(
    (elapsedSeconds) => {
      if (elapsedSeconds > 3) {
        remindUnlicensedUse();
      }
      if (hasSendFirstMessage() && elapsedSeconds > 0) {
        setIsWellDoneCardVisible(true);
        clearFirstMessageQuery();
      }
    },
    [clearFirstMessageQuery, remindUnlicensedUse],
  );
  const openAdminAuthDialog = () => {
    setIsAdminAuthDialogOpen(true);
  };
  const handleOpenManageSharedLinks = (shareType) => {
    const isShareType = Object.values(shareTypes).includes(shareType);
    setInitialType(isShareType ? shareType : null);
    if (isShareType) {
      setSharedLinksKey((previousCount) => previousCount + 1);
    }
    setIsManageSharedLinksOpen(true);
  };
  const updateChatID = useCallback((chatID) => {
    setChatIDToShare(chatID);
  }, []);
  const handleExportChats = useCallback(
    (chatIDs) =>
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
    async (query, options) =>
      await chatStoreRef.current.searchChats(query, options),
    [],
  );
  const handleSpeechSettingClick = useCallback(() => {
    setIsSpeechSettingsDialogOpen(true);
  }, []);
  const openPlugins = useCallback((plugin) => {
    if (plugin) {
      setIsOpen(true);
      setPlugin(plugin);
    } else updateCurrentTab("plugins");
  }, []);
  const moveChatsToFolder = useCallback(
    async (items, folderID) => {
      mergeUpdatedChats(
        await chatStoreRef.current.bulkUpdateChatFields(
          items.reduce((accumulator, item) => {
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
    (feature) =>
      !!hostConfig.managed || hasPlanFeature(feature, licensePayload),
    [licensePayload, hostConfig],
  );
  const orgForcedCharacter = hostConfig.defaultCharacterID
    ? getSystemCharacters.find(
        (systemCharacter) =>
          systemCharacter.id === hostConfig.defaultCharacterID,
      )
    : undefined;
  const isWorkspaceBarEnabled = isChatFeatureEnabled(
    "showWorkspaceBar",
    hostConfig.chatFeatures,
  );
  const licenseContext = useMemo(
    () => ({
      serverHostConfig,
      licensePayload,
      userCanUse: hasManaged,
      lastVerifiedToken,
      userDataStoreRef: chatStoreRef,
      decryptPassword,
    }),
    [
      serverHostConfig,
      licensePayload,
      hasManaged,
      lastVerifiedToken,
      decryptPassword,
    ],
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
