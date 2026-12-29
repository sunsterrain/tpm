import type { Chat, HostConfig, LicensePayload } from "../../shared/types";
import {
  getAccountSections,
  getAdvancedSections,
  getPreferenceSections,
} from "./settingsSections.tsx";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { SettingsNavigation } from "./SettingsNavigation.tsx";

import type { MouseEventHandler } from "react";

interface SettingsPanelContentProps {
  userDataStoreRef: any;
  onStartChangeApparanceSettings?: () => void;
  hostConfig: HostConfig | undefined;
  onImportData: any;
  setIsSidebarColorDialogOpen?: (value: boolean) => void;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  showManageSharedLinks: boolean | undefined;
  licensePayload: LicensePayload | undefined;
  allowCloudSubscription: boolean | undefined;
  licenseError: any;
  verifyLicenseKey: (savedLicenseKey: any) => void;
  onBuyOrUpgrade: () => void;
  onViewArchivedChats: any;
  onPluginShortcutClick: any;
  onNavigateToKB: () => void;
  chats?: Chat[];
}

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
}: SettingsPanelContentProps) {
  const { user } = useHostedUser();
  return (
    <div className="text-sm max-w-4xl">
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
    </div>
  );
}
