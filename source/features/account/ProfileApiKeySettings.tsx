import type { UserProfile, Provider } from "../../shared/types";

import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { ProviderSettingsList } from "../providers/ProviderSettingsList.tsx";
import { ApiKeyEncryption } from "../providers/ApiKeyEncryption.tsx";

interface ProfileApiKeySettingsProps {
  selectedProfile: UserProfile;
  updateProfile: (selectedProfileID: string, updater: (profile: any) => any) => void;
  providersNeedingKeys: Provider[];
  handlePatchSettings: (
    args: any[] | { providerID: string; settings: Record<string, any>; shouldTest: boolean },
  ) => void;
  handleTestSettings: (
    args: any[] | { providerID: string; settings?: Record<string, any> },
  ) => void;
  hasMatchingProviderSetting: (selectedProfile: any) => boolean;
  setSelectedProfile: (encryptProfile: (profile: any) => any) => void;
}

/** Lets the profile use its own API keys. */
export function ProfileApiKeySettings({
  selectedProfile,
  updateProfile,
  providersNeedingKeys,
  handlePatchSettings,
  handleTestSettings,
  hasMatchingProviderSetting,
  setSelectedProfile,
}: ProfileApiKeySettingsProps) {
  return (
    <div className="space-y-4">
      <ConfigurableToggleSwitch
        data-element-id="profile-setting-assign-api-keys-toggle"
        size="small"
        labelOrder="last"
        labelClassName="text-sm font-semibold"
        label={CoreI18n._("Assign API keys for this profile")}
        description={CoreI18n._("The assigned API keys will be used for the respective features.")}
        enabled={!!selectedProfile.providerSettings}
        setEnabled={() => {
          const selectedProfileID = selectedProfile?.id;
          if (selectedProfileID) {
            updateProfile(selectedProfileID, (profile) =>
              profile.id !== selectedProfileID
                ? profile
                : {
                    ...profile,
                    providerSettings: profile.providerSettings ? null : {},
                  },
            );
          }
        }}
      />
      {selectedProfile.providerSettings ? (
        <div className="space-y-4">
          <ProviderSettingsList
            providers={providersNeedingKeys}
            providerSettings={selectedProfile.providerSettings}
            onPatchSettings={handlePatchSettings}
            onTestSettings={handleTestSettings}
          />
          {hasMatchingProviderSetting(selectedProfile) ? (
            <ApiKeyEncryption
              selectedProfile={selectedProfile}
              setSelectedProfile={setSelectedProfile}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
