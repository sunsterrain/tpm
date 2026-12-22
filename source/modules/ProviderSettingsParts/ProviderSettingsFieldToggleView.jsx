import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useLingui } from "@lingui/react";
import { handleI18nText } from "./handleI18nText.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsSecretEditButtonView.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
    matches = void 0 !== draftValue,
    value = (
      <FieldLabel
        htmlFor={amount}
        className="antialiased"
        scale="sm"
        weight="semibold"
        leading="5"
        extraClassName="text-slate-900 dark:text-white"
      >
        {handleI18nText({
          i18n,
          text: setting.label,
        })}
      </FieldLabel>
    ),
    value2 = setting.description ? (
      <Text as="p" scale="xs" className="leading-5" tone="body">
        {handleI18nText({
          i18n,
          text: setting.description,
        })}
      </Text>
    ) : null;
  if ("boolean" === setting.type) {
    let isMissing =
      "boolean" == typeof savedValue ? savedValue : !!setting.defaultValue;
    return (
      <Stack layout="row" align="center" gap="3">
        <Stack layout="row" grow className="flex-col">
          {value}
          {value2}
        </Stack>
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
  return "password" === setting.type ? (
    <Stack layout="column" gap="2">
      <Stack layout="column">
        {value}
        {value2}
      </Stack>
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
