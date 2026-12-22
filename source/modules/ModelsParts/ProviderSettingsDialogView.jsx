import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../Models.jsx";
import { ProviderSettingsCardEditButtonView } from "../ProviderSettings.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nText } from "../ProviderSettings.jsx";
import {
  normalizeDraftSettings,
  getProvidedRequiredSettings,
  splitProviderSettings,
} from "../ProviderCatalog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
export const ProviderSettingsDialogView = ({
  provider,
  settings,
  onPatchSettings,
  onTestSettings,
  open,
  onClose,
}) => {
  let { i18n, _: _ } = useLingui(),
    [loading, setLoading] = React.useState(false),
    [error, setError] = React.useState(""),
    [draftSettings, setDraftSettings] = React.useState({});
  React.useEffect(() => {
    if (open) {
      setDraftSettings({});
      setError("");
    }
  }, [open]);
  let editing = Object.keys(draftSettings).length > 0,
    draftSettings2 = normalizeDraftSettings({
      provider,
      draftSettings,
    }),
    shouldTest =
      !!(provider?.testModelID || provider?.testAPIKeyEndpoint) &&
      Object.values(draftSettings2).some(Boolean),
    handleSettingFieldChange = React.useCallback((value, value2) => {
      setError("");
      value2 === null
        ? setDraftSettings((previousDraftSettings) => {
            let result = {
              ...previousDraftSettings,
            };
            delete result[value];
            return result;
          })
        : setDraftSettings((previousDraftSettings) => ({
            ...previousDraftSettings,
            [value]: value2,
          }));
    }, []),
    handleSubmit = async (event) => {
      event.preventDefault();
      setError("");
      let value = getProvidedRequiredSettings({
        provider,
        draftSettings,
      })[0];
      if (value)
        return void setError(
          _({
            id: "qz0KKG",
            values: {
              0: handleI18nText({
                i18n,
                text: value.label,
              }),
            },
          }),
        );
      if (!Object.keys(draftSettings2).length)
        return void setError(
          _({
            id: "uqMh5_",
          }),
        );
      setLoading(true);
      try {
        await onPatchSettings({
          settings: draftSettings2,
          shouldTest: shouldTest,
        });
        setDraftSettings({});
        toast.success(
          _({
            id: "oqLZ23",
          }),
        );
        onClose();
      } catch (error2) {
        setError(
          error2?.message ||
            _({
              id: "m-zVUp",
            }),
        );
      } finally {
        setLoading(false);
      }
    },
    handleClearSettings = async () => {
      setError("");
      setLoading(true);
      try {
        let value = Object.fromEntries(
          (provider.settingDefinitions || []).map((item) => [item.name, ""]),
        );
        await onPatchSettings({
          settings: value,
          shouldTest: false,
        });
        toast.success(
          _({
            id: "KESN48",
          }),
        );
        onClose();
      } catch (error2) {
        setError(
          error2?.message ||
            _({
              id: "m-zVUp",
            }),
        );
      } finally {
        setLoading(false);
      }
    },
    helper = async () => {
      setError("");
      setLoading(true);
      try {
        await onTestSettings({
          settings: draftSettings2,
        });
        toast.success(
          _({
            id: "7U78Tk",
          }),
        );
      } catch (error2) {
        setError(
          error2?.message ||
            _({
              id: "7zzUYe",
            }),
        );
      } finally {
        setLoading(false);
      }
    },
    { optionalSettings, requiredSettings } = splitProviderSettings(provider);
  return (
    <AppDialog
      data-element-id="provider-settings-dialog"
      position="top"
      open={open}
      setOpen={onClose}
      wide2={true}
      showCloseButton={false}
    >
      <Column gap="4">
        <DialogHeading scale="base" className="sm:text-xl" noShrink>
          {provider?.title}{" "}
          {_({
            id: "ywFj2D",
          })}
        </DialogHeading>
        {provider ? (
          <ProviderSettingsCardEditButtonView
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
            onTestConnection={onTestSettings ? helper : undefined}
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
              className="flex-1 md:flex-none"
            >
              <Trans id="yz7wBu" />
            </ThemedButton>
          </Row>
        )}
      </Column>
    </AppDialog>
  );
};
