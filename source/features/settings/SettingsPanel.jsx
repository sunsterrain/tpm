import { SettingsPanelContent } from "./SettingsPanelContent.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export const ownSomethingWentWrongMessage = {
  id: "_nDSZq" /* Something went wrong. Please try again. Open Developer Console to see more details. */,
};

function SettingsPanel({
  hostConfig,
  onStartChangeApparanceSettings,
  chats,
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
  userDataStoreRef,
  onNavigateToKB,
}) {
  return (
    <Stack padding="6" className="h-screen" overflow="yAuto">
      <SettingsPanelContent
        userDataStoreRef={userDataStoreRef}
        hostConfig={hostConfig}
        onStartChangeApparanceSettings={onStartChangeApparanceSettings}
        chats={chats}
        onImportData={onImportData}
        setIsSidebarColorDialogOpen={setIsSidebarColorDialogOpen}
        onOpenManageSharedLinks={onOpenManageSharedLinks}
        showManageSharedLinks={showManageSharedLinks}
        licensePayload={licensePayload}
        allowCloudSubscription={allowCloudSubscription}
        licenseError={licenseError}
        verifyLicenseKey={verifyLicenseKey}
        onBuyOrUpgrade={onBuyOrUpgrade}
        onViewArchivedChats={onViewArchivedChats}
        onPluginShortcutClick={onPluginShortcutClick}
        onNavigateToKB={onNavigateToKB}
      />
    </Stack>
  );
}

export const SettingsPanelApi = {
  default: SettingsPanel,
};
