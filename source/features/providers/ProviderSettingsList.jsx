import { normalizeDraftSettings, splitProviderSettings } from "./ProviderCatalog.js";
import { useLingui } from "@lingui/react";
import { useMemo, useState } from "react";
import { ProviderSettingsCard } from "./ProviderSettingsCard.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { createProviderSettingsHandlers } from "./createProviderSettingsHandlers.js";

export function ProviderSettingsList({
  providers,
  providerSettings,
  onPatchSettings,
  onTestSettings,
  onCompleted,
  showActionsMenu = true,
}) {
  const { i18n, _ } = useLingui();
  const [testingByProviderID, setTestingByProviderID] = useState({});
  const [errorsByProviderID, setErrorsByProviderID] = useState({});
  const [draftSettingsByProviderID, setDraftSettingsByProviderID] = useState({});
  const filteredProviders = useMemo(
    () =>
      (providers || []).filter((provider) =>
        provider.settingDefinitions?.some((settingDefinition) => settingDefinition.required),
      ),
    [providers],
  );
  const {
    setProviderError,
    discardDraft,
    shouldTestSettings,
    saveProviderSettings,
    handleSubmit,
    handleTestSettings,
  } = createProviderSettingsHandlers({
    setTestingByProviderID,
    setErrorsByProviderID,
    setDraftSettingsByProviderID,
    testingByProviderID,
    onPatchSettings,
    i18n,
    draftSettingsByProviderID,
    _,
    onCompleted,
    onTestSettings,
  });
  return (
    <Stack mt="6" space="3">
      {filteredProviders.map((provider) => {
        const draftSettings = draftSettingsByProviderID[provider.id] || {};
        const normalizedDraft = normalizeDraftSettings({
          provider,
          draftSettings,
        });
        const { optionalSettings, requiredSettings } = splitProviderSettings(provider);
        return (
          <ProviderSettingsCard
            provider={provider}
            settings={providerSettings?.[provider.id]}
            draftSettings={draftSettings}
            requiredSettings={requiredSettings}
            optionalSettings={optionalSettings}
            editing={Object.keys(draftSettings).length > 0}
            loading={!!testingByProviderID[provider.id]}
            shouldTest={shouldTestSettings({
              provider,
              settings: normalizedDraft,
            })}
            error={errorsByProviderID[provider.id]}
            showActionsMenu={showActionsMenu}
            onSettingFieldChange={(event, fieldValue) => {
              const updateDraftSetting = ({ providerID, field, value: settingValue }) => {
                setProviderError({
                  providerID,
                  error: "",
                });
                setDraftSettingsByProviderID((previousRecord) => ({
                  ...previousRecord,
                  [providerID]: {
                    ...(previousRecord[providerID] || {}),
                    [field]: settingValue,
                  },
                }));
              };
              updateDraftSetting({
                providerID: provider.id,
                field: event,
                value: fieldValue,
              });
            }}
            onSubmit={(event) =>
              handleSubmit({
                event,
                provider,
              })
            }
            onCancel={() => {
              const providerID = provider.id;
              setProviderError({
                providerID,
                error: "",
              });
              discardDraft(providerID);
            }}
            onClearSettings={() => {
              const settings = Object.fromEntries(
                (provider.settingDefinitions || []).map((settingDefinition) => [
                  settingDefinition.name,
                  "",
                ]),
              );
              saveProviderSettings({
                provider,
                settings,
                shouldTest: false,
                successMessage: _({
                  id: "KESN48" /* Provider settings cleared. */,
                }),
              });
            }}
            onTestConnection={onTestSettings ? () => handleTestSettings(provider) : undefined}
            key={provider.id}
          />
        );
      })}
    </Stack>
  );
}
