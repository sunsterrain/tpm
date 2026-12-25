import { unableToSaveProviderSettingsMessage } from "./providerSettingsConstants.js";
import {
  getProvidedRequiredSettings,
  normalizeDraftSettings,
  splitProviderSettings,
} from "./ProviderCatalog.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useMemo, useState } from "react";
import { translateApiSettingText } from "./translateApiSettingText.js";
import { ProviderSettingsCardEditButton } from "./ProviderSettingsCardEditButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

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
  const [draftSettingsByProviderID, setDraftSettingsByProviderID] = useState(
    {},
  );
  const filteredProviders = useMemo(
    () =>
      (providers || []).filter((provider) =>
        provider.settingDefinitions?.some(
          (settingDefinition) => settingDefinition.required,
        ),
      ),
    [providers],
  );
  const updateRecord = ({ providerID, loading }) => {
    setTestingByProviderID((previousRecord) => ({
      ...previousRecord,
      [providerID]: loading,
    }));
  };
  const updateRecord2 = ({ providerID, error }) => {
    setErrorsByProviderID((previousRecord) => ({
      ...previousRecord,
      [providerID]: error,
    }));
  };
  const updateRecord3 = (providerID) => {
    setDraftSettingsByProviderID((previousRecord) => {
      const result = {
        ...previousRecord,
      };
      delete result[providerID];
      return result;
    });
  };
  const shouldTestSettings = ({ provider, settings }) =>
    !!(provider.testModelID || provider.testAPIKeyEndpoint) &&
    Object.values(settings).some(Boolean);
  const handleUpdateRecord = async ({
    provider,
    settings,
    shouldTest,
    successMessage,
  }) => {
    if (testingByProviderID[provider.id]) return false;
    updateRecord2({
      providerID: provider.id,
      error: "",
    });
    try {
      updateRecord({
        providerID: provider.id,
        loading: true,
      });
      await onPatchSettings({
        providerID: provider.id,
        settings,
        shouldTest,
      });
      toast.success(successMessage);
      updateRecord3(provider.id);
      return true;
    } catch (error) {
      updateRecord2({
        providerID: provider.id,
        error:
          handleI18nMessage({
            i18n,
            message: error?.message,
          }) || i18n._(unableToSaveProviderSettingsMessage),
      });
      return false;
    } finally {
      updateRecord({
        providerID: provider.id,
        loading: false,
      });
    }
  };
  const handleSubmit = async ({ event, provider }) => {
    event.preventDefault();
    const draftSetting = draftSettingsByProviderID[provider.id] || {};
    const providedRequiredSetting = getProvidedRequiredSettings({
      provider,
      draftSettings: draftSetting,
    })[0];
    if (providedRequiredSetting) {
      updateRecord2({
        providerID: provider.id,
        error: _({
          id: "qz0KKG" /* {0} cannot be empty. */,
          values: {
            0: translateApiSettingText({
              i18n,
              text: providedRequiredSetting.label,
            }),
          },
        }),
      });
      return;
    }
    const draftSettings = normalizeDraftSettings({
      provider,
      draftSettings: draftSetting,
    });
    if (Object.keys(draftSettings).length) {
      if (
        await handleUpdateRecord({
          provider,
          settings: draftSettings,
          shouldTest: shouldTestSettings({
            provider,
            settings: draftSettings,
          }),
          successMessage: _({
            id: "seU89R" /* Provider settings updated. */,
          }),
        })
      ) {
        onCompleted?.();
      }
    } else {
      updateRecord2({
        providerID: provider.id,
        error: _({
          id: "uqMh5_" /* Please enter a value before saving. */,
        }),
      });
    }
  };
  const handleTestSettings = async (provider) => {
    if (!testingByProviderID[provider.id]) {
      updateRecord2({
        providerID: provider.id,
        error: "",
      });
      try {
        updateRecord({
          providerID: provider.id,
          loading: true,
        });
        await onTestSettings({
          providerID: provider.id,
          settings: normalizeDraftSettings({
            provider,
            draftSettings: draftSettingsByProviderID[provider.id] || {},
          }),
        });
        toast.success(
          _({
            id: "7U78Tk" /* Connection successful. */,
          }),
        );
      } catch (error) {
        updateRecord2({
          providerID: provider.id,
          error:
            handleI18nMessage({
              i18n,
              message: error?.message,
            }) || i18n._(unableToSaveProviderSettingsMessage),
        });
      } finally {
        updateRecord({
          providerID: provider.id,
          loading: false,
        });
      }
    }
  };
  return (
    <Stack mt="6" space="3">
      {filteredProviders.map((provider) => {
        const draftSettings = draftSettingsByProviderID[provider.id] || {};
        const draftSettings2 = normalizeDraftSettings({
          provider,
          draftSettings,
        });
        const { optionalSettings, requiredSettings } =
          splitProviderSettings(provider);
        return (
          <ProviderSettingsCardEditButton
            provider={provider}
            settings={providerSettings?.[provider.id]}
            draftSettings={draftSettings}
            requiredSettings={requiredSettings}
            optionalSettings={optionalSettings}
            editing={Object.keys(draftSettings).length > 0}
            loading={!!testingByProviderID[provider.id]}
            shouldTest={shouldTestSettings({
              provider,
              settings: draftSettings2,
            })}
            error={errorsByProviderID[provider.id]}
            showActionsMenu={showActionsMenu}
            onSettingFieldChange={(event, fieldValue) => {
              const updateDraftSetting = ({
                providerID,
                field,
                value: settingValue,
              }) => {
                updateRecord2({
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
              updateRecord2({
                providerID,
                error: "",
              });
              updateRecord3(providerID);
            }}
            onClearSettings={() => {
              const settings = Object.fromEntries(
                (provider.settingDefinitions || []).map((settingDefinition) => [
                  settingDefinition.name,
                  "",
                ]),
              );
              handleUpdateRecord({
                provider,
                settings,
                shouldTest: false,
                successMessage: _({
                  id: "KESN48" /* Provider settings cleared. */,
                }),
              });
            }}
            onTestConnection={
              onTestSettings ? () => handleTestSettings(provider) : undefined
            }
            key={provider.id}
          />
        );
      })}
    </Stack>
  );
}
