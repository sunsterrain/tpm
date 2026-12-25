import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { useLingui } from "@lingui/react";
import { translateApiSettingText } from "./translateApiSettingText.js";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { ProviderFieldLabel } from "../../shared/ui/fields/ProviderFieldLabel.jsx";
import { ProviderSettingField } from "../../shared/ui/fields/ProviderSettingField.jsx";

export function ProviderSettingsFieldToggle({
  provider,
  setting,
  savedValue,
  draftValue,
  onChange,
  disabled = false,
}) {
  const { i18n } = useLingui();
  const htmlFor = provider.id + setting.name;
  const matches = draftValue !== undefined;
  const fieldLabelNode = (
    <ProviderFieldLabel htmlFor={htmlFor}>
      {translateApiSettingText({
        i18n,
        text: setting.label,
      })}
    </ProviderFieldLabel>
  );
  const paragraphNode = setting.description ? (
    <Paragraph scale="xs" leading="5" tone="body">
      {translateApiSettingText({
        i18n,
        text: setting.description,
      })}
    </Paragraph>
  ) : null;
  if (setting.type === "boolean") {
    const isMissing =
      typeof savedValue == "boolean" ? savedValue : !!setting.defaultValue;
    return (
      <Stack layout="row" align="center" gap="3">
        <Column grow>
          {fieldLabelNode}
          {paragraphNode}
        </Column>
        <ConfigurableToggleSwitch
          data-element-id="provider-settings-field-toggle"
          data-element-key={setting.name}
          ariaLabel={setting.label}
          locked={disabled}
          enabled={matches ? !!draftValue : isMissing}
          setEnabled={(enabled) => onChange(enabled)}
        />
      </Stack>
    );
  }
  return setting.type === "password" ? (
    <Stack layout="column" gap="2">
      <Column>
        {fieldLabelNode}
        {paragraphNode}
      </Column>
      <ProviderSettingsSecretEditButton
        provider={provider}
        setting={setting}
        savedValue={savedValue}
        draftValue={draftValue}
        disabled={disabled}
        onChange={onChange}
      />
    </Stack>
  ) : (
    <Stack layout="column">
      {fieldLabelNode}
      {paragraphNode}
      <ProviderSettingField
        dir="ltr"
        data-element-id="provider-settings-field-input"
        data-element-key={setting.name}
        id={htmlFor}
        mt="2"
        disabledCursor="default"
        value={matches ? draftValue : savedValue || ""}
        onChange={(event) => onChange(event.target.value)}
        type="text"
        autoComplete="off"
        placeholder={setting.placeholder || ""}
        disabled={disabled}
      />
    </Stack>
  );
}
