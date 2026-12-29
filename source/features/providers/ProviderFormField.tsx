import { type ComponentProps, useEffect, useMemo, useRef, useState } from "react";

import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { Provider, ProviderSettingDefinition } from "../../shared/types";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ProviderSettingFields } from "./ProviderSettingFields.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { splitProviderSettings, maskSecret } from "./ProviderCatalog.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.tsx";
import { ProviderFieldLabel } from "./ui/ProviderFieldLabel.tsx";

interface ProviderFormFieldProps {
  provider: Provider;
  settings: any;
  draftSettings?: Record<string, any>;
  onSettingFieldChange: (event: string, fieldValue: boolean | null) => void;
  disabled?: boolean;
  showCancelEditButton?: boolean;
  autoFocus?: boolean;
}

interface RenderSettingFieldInput {
  setting: ProviderSettingDefinition;
  required?: boolean;
  autoFocus?: boolean;
  showGuideURL?: boolean;
}

export function ProviderFormField({
  provider,
  settings,
  draftSettings = {},
  onSettingFieldChange,
  disabled = false,
  showCancelEditButton = true,
  autoFocus = false,
}: ProviderFormFieldProps) {
  const { i18n } = useLingui();
  const [showChevronUpIcon, setShowChevronUpIcon] = useState(false);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const { optionalSettings, requiredSettings } = useMemo(
    () => splitProviderSettings(provider),
    [provider],
  );
  const optionalSettingCount = optionalSettings.length;
  const handleSettingFieldChange = ({ field, inputValue }: { field: string; inputValue: any }) => {
    onSettingFieldChange?.(field, inputValue);
  };
  useEffect(() => {
    if (autoFocus && firstInputRef.current) {
      firstInputRef.current.focus();
      firstInputRef.current.select?.();
    }
  }, [autoFocus]);
  const renderSettingField = ({
    setting,
    required = false,
    autoFocus,
    showGuideURL,
  }: RenderSettingFieldInput) => {
    const savedValue = settings?.[setting.name] || "";
    const hasDraftSetting = draftSettings?.hasOwnProperty(setting.name);
    const isSecret = setting.type === "password";
    const draftSetting = draftSettings?.[setting.name];
    const inputValue = hasDraftSetting
      ? draftSetting !== undefined
        ? draftSetting
        : ""
      : savedValue;
    const showsSavedValue = savedValue && !hasDraftSetting;
    const displayedValue = isSecret ? maskSecret(savedValue) : savedValue;
    const canClear = savedValue && !hasDraftSetting;
    if (setting.type === "boolean") {
      const savedToggle = settings?.[setting.name];
      const enabled = hasDraftSetting
        ? !!draftSetting
        : !!(typeof savedToggle == "boolean" ? savedToggle : setting.defaultValue);
      return (
        <div
          className="flex items-center gap-3 py-2"
          data-element-id="provider-settings-form-field-item"
          data-element-key={setting.name}
          key={setting.name}
        >
          <div className="flex flex-col flex-1">
            <ProviderFieldLabel htmlFor={provider.id + setting.name}>
              {translateApiSettingText({
                i18n,
                text: setting.label,
              })}
              {required ? <span className="text-red-500 ms-1">*</span> : null}
            </ProviderFieldLabel>
            {setting.description ? (
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-5 text-balance">
                {translateApiSettingText({
                  i18n,
                  text: setting.description,
                })}
              </p>
            ) : null}
          </div>
          <ConfigurableToggleSwitch
            data-element-id="provider-settings-form-field-toggle"
            ariaLabel={setting.label}
            locked={disabled}
            enabled={enabled}
            setEnabled={(inputValue) =>
              handleSettingFieldChange({
                field: setting.name,
                inputValue,
              })
            }
          />
        </div>
      );
    }
    return (
      <div
        data-element-id="provider-settings-form-field-item"
        data-element-key={setting.name}
        className="flex flex-col"
        key={setting.name}
      >
        <label
          className="dark:text-white text-slate-900 text-sm font-semibold gap-2 leading-5 flex items-center antialiased"
          htmlFor={provider.id + setting.name}
        >
          <span>
            {translateApiSettingText({
              i18n,
              text: setting.label,
            })}
            {required ? <span className="text-red-500 ms-1">*</span> : null}
          </span>
          {provider.guideURL && showGuideURL ? (
            <GuideIconLink
              data-element-id="provider-settings-form-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              {...tooltip(CoreI18n._("Learn how to get your API key"))}
              aria-label={CoreI18n._("Learn how to get your API key")}
            >
              <ExternalLinkIcon width={14} height={14} />
            </GuideIconLink>
          ) : null}
        </label>
        {setting.description ? (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-5">
            {translateApiSettingText({
              i18n,
              text: setting.description,
            })}
          </p>
        ) : null}
        {showsSavedValue ? (
          <ChangeSection>
            <span dir="ltr" className="truncate">
              {displayedValue}
            </span>
            {canClear ? (
              <Button
                className={`whitespace-nowrap text-blue-500 disabled:opacity-50 ms-auto ${!disabled ? "hover:underline" : ""}`}
                data-element-id="provider-settings-form-change-button"
                type="button"
                disabled={disabled}
                onClick={() => {
                  const startEditingSecretField = ({
                    field,
                    isPassword,
                  }: {
                    field: string;
                    isPassword: boolean;
                  }) => {
                    onSettingFieldChange?.(field, isPassword ? "" : settings?.[field] || "");
                  };
                  return startEditingSecretField({
                    field: setting.name,
                    isPassword: isSecret,
                  });
                }}
              >
                <Trans id="Change" />
              </Button>
            ) : null}
          </ChangeSection>
        ) : (
          <div className="flex mt-2 gap-2">
            <ProviderSettingsFormField
              dir="ltr"
              data-element-id="provider-settings-form-field-input"
              id={provider.id + setting.name}
              ref={autoFocus ? firstInputRef : null}
              value={inputValue}
              onChange={(event) =>
                handleSettingFieldChange({
                  field: setting.name,
                  inputValue: event.target.value,
                })
              }
              type="text"
              autoComplete="off"
              placeholder={setting.placeholder || ""}
              disabled={disabled}
              autoFocus={hasDraftSetting || autoFocus}
            />
            {showCancelEditButton && hasDraftSetting ? (
              <ThemedButton
                data-element-id="provider-settings-form-cancel-edit-button"
                type="button"
                disabled={disabled}
                onClick={() => {
                  const cancelEditingSecretField = ({ field }: { field: string }) => {
                    onSettingFieldChange?.(field, null);
                  };
                  return cancelEditingSecretField({
                    field: setting.name,
                  });
                }}
                theme="slate"
                className="h-11"
              >
                <Trans id="Cancel" />
              </ThemedButton>
            ) : null}
          </div>
        )}
      </div>
    );
  };
  return (
    <ProviderSettingFields
      requiredSettings={requiredSettings}
      renderSettingField={renderSettingField}
      autoFocus={autoFocus}
      optionalSettings={optionalSettings}
      setShowChevronUpIcon={setShowChevronUpIcon}
      disabled={disabled}
      showChevronUpIcon={showChevronUpIcon}
      optionalSettingCount={optionalSettingCount}
    />
  );
}

function ChangeSection(props: ComponentProps<"div">) {
  return (
    <div
      className="text-base sm:text-sm text-slate-900 dark:text-white flex items-center gap-2 w-full min-w-0 rounded-xl text-start mt-2 px-3 py-2 overflow-hidden border border-gray-300 h-11 grow cursor-text bg-slate-200/60 dark:bg-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none focus:ring-inset dark:border-gray-500 dark:bg-zinc-700"
      {...props}
    />
  );
}

function ProviderSettingsFormField(props: FieldProps) {
  return (
    <Field
      variant="inset"
      className="rounded-xl px-4 w-full text-sm h-11 placeholder:opacity-50"
      layout="plain"
      {...props}
    />
  );
}
