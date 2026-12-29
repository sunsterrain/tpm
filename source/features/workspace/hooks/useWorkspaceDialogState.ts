import { useState } from "react";

/** Which dialogs, panels and full-page screens of the workspace are open. */
export function useWorkspaceDialogState() {
  const [openBuy, setOpenBuy] = useState(false);
  const [isLicenseKeyDialogOpen, setIsLicenseKeyDialogOpen] = useState(false);
  const [isLazySettingsPanelOpen, setIsLazySettingsPanelOpen] = useState(false);
  const [isManageSharedLinksOpen, setIsManageSharedLinksOpen] = useState(false);
  const [isLicenseReminderDialogOpen, setIsLicenseReminderDialogOpen] = useState(false);
  const [isBackupSyncDialogOpen, setIsBackupSyncDialogOpen] = useState(false);
  const [isAdminAuthDialogOpen, setIsAdminAuthDialogOpen] = useState(false);
  const [isDecryptKeysDialogOpen, setIsDecryptKeysDialogOpen] = useState(false);
  const [isSpeechSettingsDialogOpen, setIsSpeechSettingsDialogOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [isPluginImportDialogOpen, setIsPluginImportDialogOpen] = useState(false);
  const [isSkillUploaderOpen, setIsSkillUploaderOpen] = useState(false);
  const [isProfileSettingsOpen, setIsProfileSettingsOpen] = useState(false);
  const [isSidebarColorDialogOpen, setIsSidebarColorDialogOpen] = useState(false);
  const [isPluginsOpen, setIsPluginsOpen] = useState(false);
  const [isLandingPageOpen, setIsLandingPageOpen] = useState(false);
  const [isBackupReminderOpen, setIsBackupReminderOpen] = useState(false);
  const [isSyncScreenOpen, setIsSyncScreenOpen] = useState(false);
  const [openSupportPopup, setOpenSupportPopup] = useState(false);
  const [openAPIKeysPopup, setOpenAPIKeysPopup] = useState(false);
  const [isDataModeDialogOpen, setIsDataModeDialogOpen] = useState(false);
  const [openCloudLoginPopup, setOpenCloudLoginPopup] = useState(false);
  const [isImportAgentsDialogOpen, setIsImportAgentsDialogOpen] = useState(false);
  const [isExitIntentDialogOpen, setIsExitIntentDialogOpen] = useState(false);
  const [isUnsyncedChatsDialogOpen, setIsUnsyncedChatsDialogOpen] = useState(false);
  const [isKbWelcomeDialogOpen, setIsKbWelcomeDialogOpen] = useState(false);
  const [isWellDoneCardVisible, setIsWellDoneCardVisible] = useState(false);
  return {
    openBuy,
    setOpenBuy,
    isLicenseKeyDialogOpen,
    setIsLicenseKeyDialogOpen,
    isLazySettingsPanelOpen,
    setIsLazySettingsPanelOpen,
    isManageSharedLinksOpen,
    setIsManageSharedLinksOpen,
    isLicenseReminderDialogOpen,
    setIsLicenseReminderDialogOpen,
    isBackupSyncDialogOpen,
    setIsBackupSyncDialogOpen,
    isAdminAuthDialogOpen,
    setIsAdminAuthDialogOpen,
    isDecryptKeysDialogOpen,
    setIsDecryptKeysDialogOpen,
    isSpeechSettingsDialogOpen,
    setIsSpeechSettingsDialogOpen,
    isChangelogOpen,
    setIsChangelogOpen,
    isPluginImportDialogOpen,
    setIsPluginImportDialogOpen,
    isSkillUploaderOpen,
    setIsSkillUploaderOpen,
    isProfileSettingsOpen,
    setIsProfileSettingsOpen,
    isSidebarColorDialogOpen,
    setIsSidebarColorDialogOpen,
    isPluginsOpen,
    setIsPluginsOpen,
    isLandingPageOpen,
    setIsLandingPageOpen,
    isBackupReminderOpen,
    setIsBackupReminderOpen,
    isSyncScreenOpen,
    setIsSyncScreenOpen,
    openSupportPopup,
    setOpenSupportPopup,
    openAPIKeysPopup,
    setOpenAPIKeysPopup,
    isDataModeDialogOpen,
    setIsDataModeDialogOpen,
    openCloudLoginPopup,
    setOpenCloudLoginPopup,
    isImportAgentsDialogOpen,
    setIsImportAgentsDialogOpen,
    isExitIntentDialogOpen,
    setIsExitIntentDialogOpen,
    isUnsyncedChatsDialogOpen,
    setIsUnsyncedChatsDialogOpen,
    isKbWelcomeDialogOpen,
    setIsKbWelcomeDialogOpen,
    isWellDoneCardVisible,
    setIsWellDoneCardVisible,
  };
}

export type WorkspaceDialogs = ReturnType<typeof useWorkspaceDialogState>;
