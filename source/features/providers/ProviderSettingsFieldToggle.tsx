import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { useLingui } from "@lingui/react";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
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
        <Paragraph scale="xs" leading="5" tone="body">
          {translateApiSettingText({
            i18n,
            text: setting.description,
          })}
        </Paragraph>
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
      <Stack layout="row" align="center" gap="3">
        <Column grow>
          <ProviderSettingHeading inputID={inputID} setting={setting} />
        </Column>
        <ConfigurableToggleSwitch
          data-element-id="provider-settings-field-toggle"
          data-element-key={setting.name}
          ariaLabel={setting.label}
          locked={disabled}
          enabled={hasDraftValue ? !!draftValue : isTurnedOn}
          setEnabled={(enabled) => onChange(enabled)}
        />
      </Stack>
    );
  }
  return setting.type === "password" ? (
    <Stack layout="column" gap="2">
      <Column>
        <ProviderSettingHeading inputID={inputID} setting={setting} />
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
      <ProviderSettingHeading inputID={inputID} setting={setting} />
      <ProviderSettingField
        dir="ltr"
        data-element-id="provider-settings-field-input"
        data-element-key={setting.name}
        id={inputID}
        mt="2"
        disabledCursor="default"
        value={hasDraftValue ? draftValue : savedValue || ""}
        onChange={(event) => onChange(event.target.value)}
        type="text"
        autoComplete="off"
        placeholder={setting.placeholder || ""}
        disabled={disabled}
      />
    </Stack>
  );
}
