import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { useLingui } from "@lingui/react";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.tsx";

import { ProviderFieldLabel } from "./ui/ProviderFieldLabel.tsx";
import { ProviderSettingField } from "./ui/ProviderSettingField.tsx";
import type { Provider, ProviderSettingDefinition } from "../../shared/types";
import type { SetStateAction } from "react";

// Label of a setting, with its description underneath
function ProviderSettingHeading({
  inputID,
  setting,
}: {
  inputID: string;
  setting: ProviderSettingDefinition;
}) {
  const { i18n } = useLingui();
  return (
    <>
      <ProviderFieldLabel htmlFor={inputID}>
        {translateApiSettingText({
          i18n,
          text: setting.label,
        })}
      </ProviderFieldLabel>
      {setting.description ? (
        <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
          {translateApiSettingText({
            i18n,
            text: setting.description,
          })}
        </p>
      ) : null}
    </>
  );
}

interface ProviderSettingsFieldToggleProps {
  provider: Provider;
  setting: ProviderSettingDefinition;
  savedValue: any;
  draftValue: string | number | string[];
  onChange: (event: SetStateAction<boolean> | string) => void;
  disabled?: boolean;
}

export function ProviderSettingsFieldToggle({
  provider,
  setting,
  savedValue,
  draftValue,
  onChange,
  disabled = false,
}: ProviderSettingsFieldToggleProps) {
  const inputID = provider.id + setting.name;
  const hasDraftValue = draftValue !== undefined;
  if (setting.type === "boolean") {
    const isTurnedOn = typeof savedValue == "boolean" ? savedValue : !!setting.defaultValue;
    return (
      <div className="flex items-center gap-3">
        <div className="flex flex-col flex-1">
          <ProviderSettingHeading inputID={inputID} setting={setting} />
        </div>
        <ConfigurableToggleSwitch
          data-element-id="provider-settings-field-toggle"
          data-element-key={setting.name}
          ariaLabel={setting.label}
          locked={disabled}
          enabled={hasDraftValue ? !!draftValue : isTurnedOn}
          setEnabled={(enabled) => onChange(enabled)}
        />
      </div>
    );
  }
  return setting.type === "password" ? (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col">
        <ProviderSettingHeading inputID={inputID} setting={setting} />
      </div>
      <ProviderSettingsSecretEditButton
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
      <ProviderSettingHeading inputID={inputID} setting={setting} />
      <ProviderSettingField
        dir="ltr"
        data-element-id="provider-settings-field-input"
        data-element-key={setting.name}
        id={inputID}
        className="mt-2 disabled:cursor-default"
        value={hasDraftValue ? draftValue : savedValue || ""}
        onChange={(event) => onChange(event.target.value)}
        type="text"
        autoComplete="off"
        placeholder={setting.placeholder || ""}
        disabled={disabled}
      />
    </div>
  );
}
