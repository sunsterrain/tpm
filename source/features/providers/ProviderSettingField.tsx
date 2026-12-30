import { type ComponentProps, useEffect, useRef } from "react";

import { useLingui, Trans } from "@lingui/react";

import type { ProviderSettingDefinition } from "../../shared/types";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { maskSecret } from "./ProviderCatalog.ts";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { ProviderFieldLabel } from "./ui/ProviderFieldLabel.tsx";

export interface ProviderSettingFieldProps {
  setting: ProviderSettingDefinition;
  providerID: string;
  /** Where to learn how to get the key, linked next to the label. */
  guideURL?: string;
  settings: any;
  draftSettings: Record<string, any>;
  /** `null` drops the draft and goes back to the saved value. */
  onSettingFieldChange: (settingName: string, value: any) => void;
  disabled: boolean;
  showCancelEditButton: boolean;
  required?: boolean;
  autoFocus?: boolean;
}

/** One setting of a provider: a switch for a yes or no setting, a text box for the rest. */
export function ProviderSettingField(props: ProviderSettingFieldProps) {
  return props.setting.type === "boolean" ? (
    <ProviderSettingToggle {...props} />
  ) : (
    <ProviderSettingTextField {...props} />
  );
}

function RequiredMark() {
  return <span className="text-red-500 ms-1">*</span>;
}

function ProviderSettingToggle({
  setting,
  providerID,
  settings,
  draftSettings,
  onSettingFieldChange,
  disabled,
  required,
}: ProviderSettingFieldProps) {
  const { i18n } = useLingui();
  const savedToggle = settings?.[setting.name];
  const enabled = Object.hasOwn(draftSettings, setting.name)
    ? !!draftSettings[setting.name]
    : !!(typeof savedToggle === "boolean" ? savedToggle : setting.defaultValue);
  return (
    <div
      className="flex items-center gap-3 py-2"
      data-element-id="provider-settings-form-field-item"
      data-element-key={setting.name}
    >
      <div className="flex flex-col flex-1">
        <ProviderFieldLabel htmlFor={providerID + setting.name}>
          {translateApiSettingText({ i18n, text: setting.label })}
          {required ? <RequiredMark /> : null}
        </ProviderFieldLabel>
        {setting.description ? (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-5 text-balance">
            {translateApiSettingText({ i18n, text: setting.description })}
          </p>
        ) : null}
      </div>
      <ConfigurableToggleSwitch
        data-element-id="provider-settings-form-field-toggle"
        ariaLabel={setting.label}
        locked={disabled}
        enabled={enabled}
        setEnabled={(isEnabled) => onSettingFieldChange(setting.name, isEnabled)}
      />
    </div>
  );
}

function ProviderSettingTextField({
  setting,
  providerID,
  guideURL,
  settings,
  draftSettings,
  onSettingFieldChange,
  disabled,
  showCancelEditButton,
  required,
  autoFocus = false,
}: ProviderSettingFieldProps) {
  const { i18n } = useLingui();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const savedValue = settings?.[setting.name] || "";
  const hasDraft = Object.hasOwn(draftSettings, setting.name);
  const isSecret = setting.type === "password";

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [autoFocus]);

  return (
    <div
      data-element-id="provider-settings-form-field-item"
      data-element-key={setting.name}
      className="flex flex-col"
    >
      <label
        className="dark:text-white text-slate-900 text-sm font-semibold gap-2 leading-5 flex items-center antialiased"
        htmlFor={providerID + setting.name}
      >
        <span>
          {translateApiSettingText({ i18n, text: setting.label })}
          {required ? <RequiredMark /> : null}
        </span>
        {guideURL ? (
          <GuideIconLink
            data-element-id="provider-settings-form-guide-link"
            href={guideURL}
            target="_blank"
            rel="noopener noreferrer"
            {...tooltip(i18n._("Learn how to get your API key"))}
            aria-label={i18n._("Learn how to get your API key")}
          >
            <ExternalLinkIcon width={14} height={14} />
          </GuideIconLink>
        ) : null}
      </label>
      {setting.description ? (
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-5">
          {translateApiSettingText({ i18n, text: setting.description })}
        </p>
      ) : null}
      {savedValue && !hasDraft ? (
        <SavedValueRow>
          <span dir="ltr" className="truncate">
            {isSecret ? maskSecret(savedValue) : savedValue}
          </span>
          <Button
            className={`whitespace-nowrap text-blue-500 disabled:opacity-50 ms-auto ${!disabled ? "hover:underline" : ""}`}
            data-element-id="provider-settings-form-change-button"
            type="button"
            disabled={disabled}
            onClick={() => onSettingFieldChange(setting.name, isSecret ? "" : savedValue)}
          >
            <Trans id="Change" />
          </Button>
        </SavedValueRow>
      ) : (
        <div className="flex mt-2 gap-2">
          <ProviderSettingInput
            dir="ltr"
            data-element-id="provider-settings-form-field-input"
            id={providerID + setting.name}
            ref={inputRef}
            value={hasDraft ? (draftSettings[setting.name] ?? "") : savedValue}
            onChange={(event) => onSettingFieldChange(setting.name, event.target.value)}
            type="text"
            autoComplete="off"
            placeholder={setting.placeholder || ""}
            disabled={disabled}
            autoFocus={hasDraft || autoFocus}
          />
          {showCancelEditButton && hasDraft ? (
            <ThemedButton
              data-element-id="provider-settings-form-cancel-edit-button"
              type="button"
              disabled={disabled}
              onClick={() => onSettingFieldChange(setting.name, null)}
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
}

function SavedValueRow(props: ComponentProps<"div">) {
  return (
    <div
      className="text-base sm:text-sm text-slate-900 dark:text-white flex items-center gap-2 w-full min-w-0 rounded-xl text-start mt-2 px-3 py-2 overflow-hidden border border-gray-300 h-11 grow cursor-text bg-slate-200/60 dark:bg-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none focus:ring-inset dark:border-gray-500 dark:bg-zinc-700"
      {...props}
    />
  );
}

function ProviderSettingInput(props: FieldProps) {
  return (
    <Field
      variant="inset"
      className="rounded-xl px-4 w-full text-sm h-11 placeholder:opacity-50"
      layout="plain"
      {...props}
    />
  );
}
