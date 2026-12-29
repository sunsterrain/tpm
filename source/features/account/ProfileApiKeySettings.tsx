import type { UserProfile } from "../../shared/types";
import type { Provider } from "../../shared/types";
import { Stack } from "../../shared/ui/Stack.tsx";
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
    <Stack space="4">
      <ConfigurableToggleSwitch
        data-element-id="profile-setting-assign-api-keys-toggle"
        size="small"
        labelOrder="last"
        labelClassName="text-sm font-semibold"
        label={CoreI18n._({
          id: "veO8PQ" /* Assign API keys for this profile */,
        })}
        description={CoreI18n._({
          id: "tkUj2P" /* The assigned API keys will be used for the respective features. */,
        })}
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
        <Stack space="4">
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
        </Stack>
      ) : null}
    </Stack>
  );
}
