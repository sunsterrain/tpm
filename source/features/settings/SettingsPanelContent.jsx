import {
  getAccountSections,
  getAdvancedSections,
  getPreferenceSections,
} from "./settingsSections.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { SettingsNavigation } from "./SettingsNavigation.jsx";
import { Box } from "../../shared/ui/Box.jsx";

export function SettingsPanelContent({
  userDataStoreRef,
  onStartChangeApparanceSettings,
  hostConfig,
  onImportData,
  setIsSidebarColorDialogOpen,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  licensePayload,
  allowCloudSubscription,
  licenseError,
  verifyLicenseKey,
  onBuyOrUpgrade,
  onViewArchivedChats,
  onPluginShortcutClick,
  onNavigateToKB,
}) {
  const { user } = useHostedUser();
  return (
    <Box textSize="sm" maxWidth="4xl">
      <SettingsNavigation
        sections={[
          ...getAccountSections({
            userDataStoreRef,
            hostConfig,
            onImportData,
            onOpenManageSharedLinks,
            showManageSharedLinks,
            licensePayload,
            allowCloudSubscription,
            licenseError,
            verifyLicenseKey,
            onBuyOrUpgrade,
            onViewArchivedChats,
            onNavigateToKB,
            user,
          }),
          ...getPreferenceSections({
            hostConfig,
            onStartChangeApparanceSettings,
            setIsSidebarColorDialogOpen,
          }),
          ...getAdvancedSections({ hostConfig, onPluginShortcutClick }),
        ]}
      />
    </Box>
  );
}
