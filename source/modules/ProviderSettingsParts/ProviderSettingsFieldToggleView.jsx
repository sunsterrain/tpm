import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useLingui } from "@lingui/react";
import { handleI18nText } from "./handleI18nText.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsSecretEditButtonView.jsx";
import { Row3 } from "../components/layout/Row.jsx";
import { Column2, PlainColumn } from "../components/layout/Column.jsx";
import { ProviderSettingsFieldInput } from "../components/forms/ProviderSettingsFieldInput.jsx";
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
      <label
        htmlFor={amount}
        className="antialiased text-sm font-semibold leading-5 text-slate-900 dark:text-white"
      >
        {handleI18nText({
          i18n,
          text: setting.label,
        })}
      </label>
    ),
    value2 = setting.description ? (
      <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
        {handleI18nText({
          i18n,
          text: setting.description,
        })}
      </p>
    ) : null;
  if ("boolean" === setting.type) {
    let isMissing =
      "boolean" == typeof savedValue ? savedValue : !!setting.defaultValue;
    return (
      <Row3>
        <div className="flex flex-1 flex-col">
          {value}
          {value2}
        </div>
        <ConfigurableToggleSwitch
          data-element-id="provider-settings-field-toggle"
          data-element-key={setting.name}
          ariaLabel={setting.label}
          locked={disabled}
          enabled={matches ? !!draftValue : isMissing}
          setEnabled={(value3) => onChange(value3)}
        />
      </Row3>
    );
  }
  return "password" === setting.type ? (
    <Column2>
      <PlainColumn>
        {value}
        {value2}
      </PlainColumn>
      <ProviderSettingsSecretEditButtonView
        provider={provider}
        setting={setting}
        savedValue={savedValue}
        draftValue={draftValue}
        disabled={disabled}
        onChange={onChange}
      />
    </Column2>
  ) : (
    <PlainColumn>
      {value}
      {value2}
      <ProviderSettingsFieldInput
        dir="ltr"
        data-element-key={setting.name}
        id={amount}
        value={matches ? draftValue : savedValue || ""}
        onChange={(event) => onChange(event.target.value)}
        type="text"
        autoComplete="off"
        placeholder={setting.placeholder || ""}
        disabled={disabled}
      />
    </PlainColumn>
  );
}
