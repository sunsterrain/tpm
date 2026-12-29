import { type ComponentProps, useEffect, useRef } from "react";
import { SecretEditButton } from "./SecretEditButton.tsx";
import { maskSecret } from "./ProviderCatalog.ts";
import { useLingui } from "@lingui/react";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { ProviderSettingField } from "./ui/ProviderSettingField.tsx";

import type { Provider, ProviderSettingDefinition } from "../../shared/types";

function SavedSecretRow(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-gray-200 dark:bg-gray-700 flex items-center gap-2 rounded-xl px-3 h-11 text-neutral-400 dark:text-neutral-500"
      {...props}
    />
  );
}

interface ProviderSettingsSecretEditButtonProps {
  provider: Provider;
  setting: ProviderSettingDefinition;
  savedValue: boolean;
  draftValue: string | number | string[];
  disabled?: boolean;
  showEditButton?: boolean;
  autoFocus?: boolean;
  onChange: (event: string) => void;
}

export function ProviderSettingsSecretEditButton({
  provider,
  setting,
  savedValue,
  draftValue,
  disabled = false,
  showEditButton = true,
  autoFocus = false,
  onChange,
}: ProviderSettingsSecretEditButtonProps) {
  const { i18n, _: translate } = useLingui();
  const inputRef = useRef<HTMLElement | null>(null);
  const hasDraftValue = draftValue !== undefined;
  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);
  return savedValue && !hasDraftValue ? (
    <SavedSecretRow>
      <span className="min-w-0 flex-1 truncate text-sm text-slate-900 dark:text-white" dir="ltr">
        {maskSecret(savedValue)}
      </span>
      {showEditButton ? (
        <SecretEditButton
          data-element-id="provider-settings-secret-edit-button"
          data-element-key={setting.name}
          pullsToEdge
          disabled={disabled}
          onClick={() => onChange("")}
          label={translate("Edit")}
        />
      ) : null}
    </SavedSecretRow>
  ) : (
    <ProviderSettingField
      dir="auto"
      data-element-id="provider-settings-secret-input"
      data-element-key={setting.name}
      ref={inputRef}
      id={provider.id + setting.name}
      className="min-w-0"
      value={draftValue ?? ""}
      onChange={(event) => onChange(event.target.value)}
      type="text"
      autoComplete="off"
      placeholder={translate("Enter {0}", {
        0: translateApiSettingText({
          i18n,
          text: setting.label,
        }),
      })}
      disabled={disabled}
      autoFocus={hasDraftValue || autoFocus}
    />
  );
}
