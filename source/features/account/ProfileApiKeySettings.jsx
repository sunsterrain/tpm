import { Stack } from "../../shared/ui/Stack.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { ProviderSettingsList } from "../providers/ProviderSettingsList.jsx";
import { ApiKeyEncryption } from "../providers/ApiKeyEncryption.jsx";

/** Lets the profile use its own API keys. */
export function ProfileApiKeySettings({
  selectedProfile,
  updateProfile,
  providersNeedingKeys,
  handlePatchSettings,
  handleTestSettings,
  hasMatchingProviderSetting,
  setSelectedProfile,
}) {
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
