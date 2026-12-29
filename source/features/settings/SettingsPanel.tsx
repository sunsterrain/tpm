import type { Chat, HostConfig, LicensePayload } from "../../shared/types";
import type { RefObject } from "react";
import { SettingsPanelContent } from "./SettingsPanelContent.tsx";

export const ownSomethingWentWrongMessage = {
  id: "Something went wrong. Please try again. Open Developer Console to see more details.",
};

interface SettingsPanelProps {
  hostConfig?: HostConfig;
  onStartChangeApparanceSettings?: () => void;
  chats?: Chat[];
  onImportData?: ((...args: any[]) => void) | null | undefined;
  setIsSidebarColorDialogOpen?: (value: boolean) => void;
  onOpenManageSharedLinks?: any;
  showManageSharedLinks?: boolean;
  licensePayload?: LicensePayload;
  allowCloudSubscription?: boolean;
  licenseError?: any;
  verifyLicenseKey?: any;
  onBuyOrUpgrade?: () => void;
  onViewArchivedChats?: ((...args: any[]) => void) | null | undefined;
  onPluginShortcutClick?: ((...args: any[]) => void) | null | undefined;
  userDataStoreRef?: RefObject<any> | null | undefined;
  onNavigateToKB?: any;
}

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
}: SettingsPanelProps) {
  return (
    <div className="p-6 h-screen overflow-y-auto">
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
        onBuyOrUpgrade={onBuyOrUpgrade!}
        onViewArchivedChats={onViewArchivedChats}
        onPluginShortcutClick={onPluginShortcutClick}
        onNavigateToKB={onNavigateToKB}
      />
    </div>
  );
}

export const SettingsPanelApi = {
  default: SettingsPanel,
};
