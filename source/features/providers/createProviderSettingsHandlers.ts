import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { unableToSaveProviderSettingsMessage } from "./providerSettingsConstants.ts";
import { getProvidedRequiredSettings, normalizeDraftSettings } from "./ProviderCatalog.ts";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import type { Provider, Translate } from "../../shared/types";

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
}: {
  setTestingByProviderID: Dispatch<SetStateAction<Record<string, any>>>;
  setErrorsByProviderID: Dispatch<SetStateAction<Record<string, any>>>;
  setDraftSettingsByProviderID: Dispatch<SetStateAction<Record<string, any>>>;
  testingByProviderID: Record<string, any>;
  onPatchSettings: (...args: any[]) => any;
  i18n: I18n;
  draftSettingsByProviderID: Record<string, any>;
  _: Translate;
  onCompleted: () => void;
  onTestSettings: (...args: any[]) => any;
}) {
  const setProviderTesting = ({
    providerID,
    loading,
  }: {
    providerID: string;
    loading: boolean;
  }) => {
    setTestingByProviderID((previousRecord) => ({
      ...previousRecord,
      [providerID]: loading,
    }));
  };
  const setProviderError = ({ providerID, error }: { providerID: string; error: string }) => {
    setErrorsByProviderID((previousRecord) => ({
      ...previousRecord,
      [providerID]: error,
    }));
  };
  const discardDraft = (providerID: string) => {
    setDraftSettingsByProviderID((previousRecord) => {
      const result = {
        ...previousRecord,
      };
      delete result[providerID];
      return result;
    });
  };
  const shouldTestSettings = ({
    provider,
    settings,
  }: {
    provider: Provider;
    settings: Record<string, any>;
  }) =>
    !!(provider.testModelID || provider.testAPIKeyEndpoint) &&
    Object.values(settings).some(Boolean);
  const saveProviderSettings = async ({
    provider,
    settings,
    shouldTest,
    successMessage,
  }: {
    provider: Provider;
    settings: Record<string, any>;
    shouldTest: boolean;
    successMessage: string;
  }) => {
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
    } catch (error: any) {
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
  const handleSubmit = async ({ event, provider }: { event: any; provider: Provider }) => {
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
  const handleTestSettings = async (provider: Provider) => {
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
      } catch (error: any) {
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
