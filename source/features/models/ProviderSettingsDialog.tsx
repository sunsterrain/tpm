import type { ProviderSettingDefinition, PluginSettingDefinition } from "../../shared/types";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ProviderSettingsCard } from "../providers/ProviderSettingsCard.tsx";
import { translateApiSettingText } from "../providers/translateApiSettingText.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import {
  normalizeDraftSettings,
  getProvidedRequiredSettings,
  splitProviderSettings,
} from "../providers/ProviderCatalog.ts";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useCallback, useEffect, useState, type SubmitEvent } from "react";

interface ProviderSettingsDialogProps {
  provider: any;
  settings: string;
  onPatchSettings: ({ settings, shouldTest }: any) => void;
  onTestSettings?: (value: { settings?: PluginSettingDefinition[] }) => void;
  open: boolean;
  onClose: () => void;
}

export const ProviderSettingsDialog = ({
  provider,
  settings,
  onPatchSettings,
  onTestSettings,
  open,
  onClose,
}: ProviderSettingsDialogProps) => {
  const { i18n, _: translate } = useLingui();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [draftSettings, setDraftSettings] = useState<Record<string, any>>({});
  useEffect(() => {
    if (open) {
      setDraftSettings({});
      setError("");
    }
  }, [open]);
  const editing = Object.keys(draftSettings).length > 0;
  const normalizedDraft = normalizeDraftSettings({
    provider,
    draftSettings,
  });
  const shouldTest =
    !!(provider?.testModelID || provider?.testAPIKeyEndpoint) &&
    Object.values(normalizedDraft).some(Boolean);
  const handleSettingFieldChange = useCallback((fieldName: string, fieldValue: string) => {
    setError("");
    if (fieldValue === null) {
      setDraftSettings((previousDraftSettings) => {
        const result = {
          ...previousDraftSettings,
        };
        delete result[fieldName];
        return result;
      });
    } else {
      setDraftSettings((previousDraftSettings) => ({
        ...previousDraftSettings,
        [fieldName]: fieldValue,
      }));
    }
  }, []);
  const handleSubmit = async (event: SubmitEvent<any>) => {
    event.preventDefault();
    setError("");
    const providedRequiredSetting = getProvidedRequiredSettings({
      provider,
      draftSettings,
    })[0];
    if (providedRequiredSetting) {
      setError(
        translate("{0} cannot be empty.", {
          0: translateApiSettingText({
            i18n,
            text: providedRequiredSetting.label,
          }),
        }),
      );
      return;
    }
    if (!Object.keys(normalizedDraft).length) {
      setError(translate("Please enter a value before saving."));
      return;
    }
    setLoading(true);
    try {
      await onPatchSettings({
        settings: normalizedDraft,
        shouldTest,
      });
      setDraftSettings({});
      toast.success(translate("Saved successfully."));
      onClose();
    } catch (error: any) {
      setError(error?.message || translate("Unable to save provider settings. Please try again."));
    } finally {
      setLoading(false);
    }
  };
  const handleClearSettings = async () => {
    setError("");
    setLoading(true);
    try {
      const settings = Object.fromEntries(
        (provider!.settingDefinitions || []).map((settingDefinition: ProviderSettingDefinition) => [
          settingDefinition.name,
          "",
        ]),
      );
      await onPatchSettings({
        settings,
        shouldTest: false,
      });
      toast.success(translate("Provider settings cleared."));
      onClose();
    } catch (error: any) {
      setError(error?.message || translate("Unable to save provider settings. Please try again."));
    } finally {
      setLoading(false);
    }
  };
  const handleTestSettings = async () => {
    setError("");
    setLoading(true);
    try {
      await onTestSettings!({
        settings: normalizedDraft,
      });
      toast.success(translate("Connection successful."));
    } catch (error: any) {
      setError(
        error?.message ||
          translate("Could not connect to the API. Please check your settings and try again."),
      );
    } finally {
      setLoading(false);
    }
  };
  const { optionalSettings, requiredSettings } = splitProviderSettings(provider!);
  return (
    <AppDialog
      data-element-id="provider-settings-dialog"
      position="top"
      open={open}
      setOpen={onClose}
      size="xl"
      showCloseButton={false}
    >
      <div className="flex flex-col gap-4">
        <h2 className="text-center text-base font-semibold sm:text-xl shrink-0">
          {provider?.title} {translate("Configuration")}
        </h2>
        {provider ? (
          <ProviderSettingsCard
            provider={provider}
            settings={settings}
            draftSettings={draftSettings}
            requiredSettings={requiredSettings}
            optionalSettings={optionalSettings}
            editing={editing}
            loading={loading}
            shouldTest={shouldTest}
            error={error}
            variant="popup"
            autoFocus={open}
            onSettingFieldChange={handleSettingFieldChange}
            onSubmit={handleSubmit}
            onCancel={() => {
              setDraftSettings({});
              setError("");
            }}
            onClearSettings={handleClearSettings}
            onTestConnection={onTestSettings ? handleTestSettings : undefined}
            key={provider.id}
          />
        ) : null}
        {editing ? null : (
          <div className="flex justify-end">
            <ThemedButton
              data-element-id="provider-settings-close-button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
              theme="slate"
              className="flex-1 md:flex-none"
            >
              <Trans id="Close" />
            </ThemedButton>
          </div>
        )}
      </div>
    </AppDialog>
  );
};
