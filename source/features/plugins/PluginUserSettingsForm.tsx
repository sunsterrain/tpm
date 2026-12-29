import { type ComponentProps, type Key, useEffect, useState } from "react";
import type { PluginSettingDefinition } from "../../shared/types";
import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.tsx";
import { Field } from "../../shared/ui/Field.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SecretInput } from "../../shared/ui/SecretInput.tsx";
import { Trans } from "@lingui/react";
import { isMaskedSecret } from "../../shared/utils/maskedSecrets.ts";

import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";

function PluginSettingLabel({
  missing,
  ...props
}: Omit<ComponentProps<"label">, "missing"> & { missing: boolean }) {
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
    <div className="flex flex-col gap-4">
      {(userSettings || []).length === 0 ? (
        <p className="text-center text-slate-500 dark:text-slate-400 p-4">
          <Trans id="This plugin does not require any settings." />
        </p>
      ) : null}
      <div className="space-y-2">
        {(userSettings || []).map((userSetting: PluginSettingDefinition, index: Key) => (
          <div
            data-element-id="plugins-user-settings-item"
            data-element-key={userSetting.name}
            className="flex flex-col gap-2"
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
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {userSetting.description}
                </div>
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
                      <Trans id="(Default)" />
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
                    className="rounded-lg"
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
          </div>
        ))}
      </div>
      {readOnly || (userSettings || []).length === 0 ? null : (
        <ThemedButton
          loading={isSaving}
          data-element-id="plugins-user-settings-save-button"
          onClick={saveSettings}
          disabled={!hasChanges || isSaving || readOnly}
          type="submit"
          theme="blue"
          className="w-fit"
        >
          <Trans id="Save" />
        </ThemedButton>
      )}
    </div>
  );
}
