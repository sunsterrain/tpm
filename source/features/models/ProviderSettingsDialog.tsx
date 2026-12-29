import type { ProviderSettingDefinition, PluginSettingDefinition } from "../../shared/types"; import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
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
import { useCallback, useEffect, useState } from "react";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import type { SubmitEvent } from "react";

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
  const { i18n, _ } = useLingui();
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
        _({
          id: "qz0KKG" /* {0} cannot be empty. */,
          values: {
            0: translateApiSettingText({
              i18n,
              text: providedRequiredSetting.label,
            }),
          },
        }),
      );
      return;
    }
    if (!Object.keys(normalizedDraft).length) {
      setError(
        _({
          id: "uqMh5_" /* Please enter a value before saving. */,
        }),
      );
      return;
    }
    setLoading(true);
    try {
      await onPatchSettings({
        settings: normalizedDraft,
        shouldTest,
      });
      setDraftSettings({});
      toast.success(
        _({
          id: "oqLZ23" /* Saved successfully. */,
        }),
      );
      onClose();
    } catch (error: any) {
      setError(
        error?.message ||
          _({
            id: "m-zVUp" /* Unable to save provider settings. Please try again. */,
          }),
      );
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
      toast.success(
        _({
          id: "KESN48" /* Provider settings cleared. */,
        }),
      );
      onClose();
    } catch (error: any) {
      setError(
        error?.message ||
          _({
            id: "m-zVUp" /* Unable to save provider settings. Please try again. */,
          }),
      );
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
      toast.success(
        _({
          id: "7U78Tk" /* Connection successful. */,
        }),
      );
    } catch (error: any) {
      setError(
        error?.message ||
          _({
            id: "7zzUYe" /* Could not connect to the API. Please check your settings and try again. */,
          }),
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
      <Column gap="4">
        <DialogHeading scale="base" textSizeSm="xl" noShrink>
          {provider?.title}{" "}
          {_({
            id: "ywFj2D" /* Configuration */,
          })}
        </DialogHeading>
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
          <Row justify="end" align="none">
            <ThemedButton
              data-element-id="provider-settings-close-button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
              theme="slate"
              grow="equal"
              className="md:flex-none"
            >
              <Trans id="yz7wBu" /* Close */ />
            </ThemedButton>
          </Row>
        )}
      </Column>
    </AppDialog>
  );
};
