import { toast } from "react-hot-toast";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { unableToSaveProviderSettingsMessage } from "./providerSettingsConstants.js";
import { getProvidedRequiredSettings, normalizeDraftSettings } from "./ProviderCatalog.js";
import { translateApiSettingText } from "./translateApiSettingText.js";

/** Test, save and discard the settings of a provider. */
export function createProviderSettingsHandlers({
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
}) {
  const setProviderTesting = ({ providerID, loading }) => {
    setTestingByProviderID((previousRecord) => ({
      ...previousRecord,
      [providerID]: loading,
    }));
  };
  const setProviderError = ({ providerID, error }) => {
    setErrorsByProviderID((previousRecord) => ({
      ...previousRecord,
      [providerID]: error,
    }));
  };
  const discardDraft = (providerID) => {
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
  const saveProviderSettings = async ({ provider, settings, shouldTest, successMessage }) => {
    if (testingByProviderID[provider.id]) return false;
    setProviderError({
      providerID: provider.id,
      error: "",
    });
    try {
      setProviderTesting({
        providerID: provider.id,
        loading: true,
      });
      await onPatchSettings({
        providerID: provider.id,
        settings,
        shouldTest,
      });
      toast.success(successMessage);
      discardDraft(provider.id);
      return true;
    } catch (error) {
      setProviderError({
        providerID: provider.id,
        error:
          handleI18nMessage({
            i18n,
            message: error?.message,
          }) || i18n._(unableToSaveProviderSettingsMessage),
      });
      return false;
    } finally {
      setProviderTesting({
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
      setProviderError({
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
        await saveProviderSettings({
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
      setProviderError({
        providerID: provider.id,
        error: _({
          id: "uqMh5_" /* Please enter a value before saving. */,
        }),
      });
    }
  };
  const handleTestSettings = async (provider) => {
    if (!testingByProviderID[provider.id]) {
      setProviderError({
        providerID: provider.id,
        error: "",
      });
      try {
        setProviderTesting({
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
        setProviderError({
          providerID: provider.id,
          error:
            handleI18nMessage({
              i18n,
              message: error?.message,
            }) || i18n._(unableToSaveProviderSettingsMessage),
        });
      } finally {
        setProviderTesting({
          providerID: provider.id,
          loading: false,
        });
      }
    }
  };
  return {
    setProviderError,
    discardDraft,
    shouldTestSettings,
    saveProviderSettings,
    handleSubmit,
    handleTestSettings,
  };
}
