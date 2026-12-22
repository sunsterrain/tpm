import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useLingui } from "@lingui/react";
import { translateApiSettingText } from "./handleI18nText.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsSecretEditButtonView.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
export function ProviderSettingsFieldToggleView({
  provider,
  setting,
  savedValue,
  draftValue,
  onChange,
  disabled = false,
}) {
  let { i18n } = useLingui(),
    amount = provider.id + setting.name,
    matches = draftValue !== undefined,
    value = (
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
    ),
    value2 = setting.description ? (
      <Paragraph scale="xs" className="leading-5" tone="body">
        {translateApiSettingText({
          i18n,
          text: setting.description,
        })}
      </Paragraph>
    ) : null;
  if (setting.type === "boolean") {
    let isMissing =
      typeof savedValue == "boolean" ? savedValue : !!setting.defaultValue;
    return (
      <Stack layout="row" align="center" gap="3">
        <Column grow>
          {value}
          {value2}
        </Column>
        <ConfigurableToggleSwitch
          data-element-id="provider-settings-field-toggle"
          data-element-key={setting.name}
          ariaLabel={setting.label}
          locked={disabled}
          enabled={matches ? !!draftValue : isMissing}
          setEnabled={(value3) => onChange(value3)}
        />
      </Stack>
    );
  }
  return setting.type === "password" ? (
    <Stack layout="column" gap="2">
      <Column>
        {value}
        {value2}
      </Column>
      <ProviderSettingsSecretEditButtonView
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
      {value}
      {value2}
      <input
        dir="ltr"
        data-element-id="provider-settings-field-input"
        data-element-key={setting.name}
        id={amount}
        className="mt-2 h-11 w-full rounded-xl border-none bg-slate-100 px-3 text-sm text-slate-900 placeholder:text-slate-400 placeholder:opacity-70 focus:ring-0 disabled:cursor-default disabled:text-neutral-400 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-500"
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
