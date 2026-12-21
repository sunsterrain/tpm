import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useLingui } from "@lingui/react";
import { handleI18nText } from "./handleI18nText.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsSecretEditButtonView.jsx";
export function ProviderSettingsFieldToggleView({
  provider,
  setting,
  savedValue,
  draftValue,
  onChange,
  disabled = false,
}) {
  let { i18n } = useLingui(),
    d = provider.id + setting.name,
    u = void 0 !== draftValue,
    c = (
      <label
        htmlFor={d}
        className="antialiased text-sm font-semibold leading-5 text-slate-900 dark:text-white"
      >
        {handleI18nText({
          i18n,
          text: setting.label,
        })}
      </label>
    ),
    h = setting.description ? (
      <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
        {handleI18nText({
          i18n,
          text: setting.description,
        })}
      </p>
    ) : null;
  if ("boolean" === setting.type) {
    let e =
      "boolean" == typeof savedValue ? savedValue : !!setting.defaultValue;
    return (
      <div className="flex items-center gap-3">
        <div className="flex flex-1 flex-col">
          {c}
          {h}
        </div>
        <ConfigurableToggleSwitch
          data-element-id="provider-settings-field-toggle"
          data-element-key={setting.name}
          ariaLabel={setting.label}
          locked={disabled}
          enabled={u ? !!draftValue : e}
          setEnabled={(e) => onChange(e)}
        />
      </div>
    );
  }
  return "password" === setting.type ? (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col">
        {c}
        {h}
      </div>
      <ProviderSettingsSecretEditButtonView
        provider={provider}
        setting={setting}
        savedValue={savedValue}
        draftValue={draftValue}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  ) : (
    <div className="flex flex-col">
      {c}
      {h}
      <input
        dir="ltr"
        data-element-id="provider-settings-field-input"
        data-element-key={setting.name}
        id={d}
        className="mt-2 h-11 w-full rounded-xl border-none bg-slate-100 px-3 text-sm text-slate-900 placeholder:text-slate-400 placeholder:opacity-70 focus:ring-0 disabled:cursor-default disabled:text-neutral-400 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-500"
        value={u ? draftValue : savedValue || ""}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        autoComplete="off"
        placeholder={setting.placeholder || ""}
        disabled={disabled}
      />
    </div>
  );
}
