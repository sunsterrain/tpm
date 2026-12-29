import type { PluginSettingDefinition } from "../../shared/types";
import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.tsx";
import type { FieldLabelProps } from "../../shared/ui/FieldLabel.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SecretInput } from "../../shared/ui/SecretInput.tsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { isMaskedSecret } from "../../shared/utils/maskedSecrets.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import type { Key } from "react";

function PluginSettingLabel({
  missing,
  ...props
}: Omit<FieldLabelProps, "missing"> & { missing: boolean }) {
  return <BlockFieldLabel className={missing ? "text-red-600 dark:text-red-400" : ""} {...props} />;
}

const className =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";

interface PluginUserSettingsFormProps {
  userSettings: any;
  entries: Record<string, any>;
  onSave: (event: Record<string, any>) => void;
  readOnly?: boolean;
  showInput?: boolean;
}

export function PluginUserSettingsForm({
  userSettings,
  entries,
  onSave,
  readOnly,
  showInput = true,
}: PluginUserSettingsFormProps) {
  const [settingsDraft, setSettingsDraft] = useState(entries);
  const [isSaving, setIsSaving] = useState(false);
  const saveSettings = async () => {
    setIsSaving(true);
    try {
      await onSave(settingsDraft);
    } catch (error) {
      console.error(error);
    }
    setIsSaving(false);
  };
  useEffect(() => {
    setSettingsDraft(entries);
  }, [entries]);
  const hasChanges = Object.keys(settingsDraft).some(
    (item) => settingsDraft[item] !== entries[item],
  );
  return (
    <Column gap="4">
      {(userSettings || []).length === 0 ? (
        <Paragraph layout="center" tone="soft" padding="4">
          <Trans id="saqKEO" /* This plugin does not require any settings. */ />
        </Paragraph>
      ) : null}
      <Stack space="2">
        {(userSettings || []).map((userSetting: PluginSettingDefinition, index: Key) => (
          <Column
            data-element-id="plugins-user-settings-item"
            data-element-key={userSetting.name}
            gap="2"
            key={index}
          >
            <div>
              <PluginSettingLabel
                missing={(userSetting.required as boolean) && !settingsDraft[userSetting.name]}
              >
                {userSetting.label}
                {userSetting.required ? " *" : ""}
              </PluginSettingLabel>
              {userSetting.description ? (
                <Text as="div" scale="xs" tone="soft">
                  {userSetting.description}
                </Text>
              ) : null}
            </div>
            {showInput ? (
              <>
                {userSetting.type === "enum" ? (
                  <InsetSelectField
                    data-element-id="plugins-user-settings-select"
                    id="model"
                    variant="inset"
                    value={settingsDraft[userSetting.name]}
                    onChange={(event) => {
                      setSettingsDraft((previousState) => ({
                        ...previousState,
                        [userSetting.name]: event.target.value,
                      }));
                    }}
                    disabled={isSaving || readOnly}
                  >
                    <option value={""}>
                      <Trans id="nMAlk3" /* (Default) */ />
                    </option>
                    {(userSetting.values || []).map((optionValue, index: Key) => (
                      <option value={optionValue} key={index}>
                        {userSetting.valueLabels?.[optionValue!] ?? optionValue}
                      </option>
                    ))}
                  </InsetSelectField>
                ) : userSetting.type === "password" || isMaskedSecret(entries[userSetting.name]) ? (
                  <SecretInput
                    data-element-id="plugins-user-settings-secret-input"
                    type={userSetting.type || "text"}
                    placeholder={userSetting.placeholder || userSetting.label}
                    className={className}
                    value={settingsDraft[userSetting.name]}
                    disabled={isSaving || readOnly}
                    onChange={(event) => {
                      setSettingsDraft((previousState) => ({
                        ...previousState,
                        [userSetting.name]: event,
                      }));
                    }}
                  />
                ) : (
                  <Field
                    data-element-id="plugins-user-settings-input"
                    type={userSetting.type || "text"}
                    placeholder={userSetting.placeholder || userSetting.label}
                    variant="inset"
                    scale="tall"
                    layout="plain"
                    rounded="lg"
                    autoComplete="new-password"
                    data-1p-ignore={true}
                    data-lpignore="true"
                    value={settingsDraft[userSetting.name] || ""}
                    disabled={isSaving || readOnly}
                    onChange={(event) => {
                      const settingValue =
                        userSetting.type === "number"
                          ? Number(event.target.value)
                          : event.target.value;
                      setSettingsDraft((previousState) => ({
                        ...previousState,
                        [userSetting.name]: settingValue,
                      }));
                    }}
                  />
                )}
              </>
            ) : null}
          </Column>
        ))}
      </Stack>
      {readOnly || (userSettings || []).length === 0 ? null : (
        <ThemedButton
          loading={isSaving}
          data-element-id="plugins-user-settings-save-button"
          onClick={saveSettings}
          disabled={!hasChanges || isSaving || readOnly}
          type="submit"
          theme="blue"
          fitWidth
        >
          <Trans id="tfDRzk" /* Save */ />
        </ThemedButton>
      )}
    </Column>
  );
}
