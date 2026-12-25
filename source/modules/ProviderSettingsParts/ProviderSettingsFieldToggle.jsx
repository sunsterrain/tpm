import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useLingui } from "@lingui/react";
import { translateApiSettingText } from "./handleI18nText.jsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Field } from "../components/ui/Field.jsx";
export function ProviderSettingsFieldToggle({
  provider,
  setting,
  savedValue,
  draftValue,
  onChange,
  disabled = false,
}) {
  const { i18n } = useLingui();
  const amount = provider.id + setting.name;
  const matches = draftValue !== undefined;
  const fieldLabelNode = (
    <FieldLabel
      htmlFor={amount}
      tone="strong"
      scale="sm"
      weight="semibold"
      leading="5"
      className="antialiased"
    >
      {translateApiSettingText({
        i18n,
        text: setting.label,
      })}
    </FieldLabel>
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
      <Field
        dir="ltr"
        data-element-id="provider-settings-field-input"
        data-element-key={setting.name}
        id={amount}
        fill="slate"
        tone="strong"
        rounded="xl"
        padding="x3"
        fullWidth
        text="sm"
        borderless
        h="11"
        hint="slateLight"
        mt="2"
        disabledCursor="default"
        className="placeholder:opacity-70 focus:ring-0 disabled:text-neutral-400 dark:placeholder:text-slate-500"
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
