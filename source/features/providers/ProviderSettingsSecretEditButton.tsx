import { SecretEditButton } from "./SecretEditButton.tsx";
import { maskSecret } from "./ProviderCatalog.ts";
import { useLingui } from "@lingui/react";
import { useEffect, useRef } from "react";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { ProviderSettingField } from "./ui/ProviderSettingField.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { Provider, ProviderSettingDefinition } from "../../shared/types";

function SavedSecretRow(props: StackProps) {
  return (
    <Stack
      fill="gray"
      layout="row"
      align="center"
      gap="2"
      rounded="xl"
      px="3"
      h="11"
      className="text-neutral-400 dark:text-neutral-500"
      {...props}
    />
  );
}

function MaskedSecretText(props: TextProps) {
  return <Text minZero grow truncate scale="sm" tone="strong" {...props} />;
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
  const { i18n, _ } = useLingui();
  const inputRef = useRef<HTMLElement | null>(null);
  const hasDraftValue = draftValue !== undefined;
  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);
  return savedValue && !hasDraftValue ? (
    <SavedSecretRow>
      <MaskedSecretText dir="ltr">{maskSecret(savedValue)}</MaskedSecretText>
      {showEditButton ? (
        <SecretEditButton
          data-element-id="provider-settings-secret-edit-button"
          data-element-key={setting.name}
          pullsToEdge
          disabled={disabled}
          onClick={() => onChange("")}
          label={_({
            id: "ePK91l" /* Edit */,
          })}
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
      minZero
      value={draftValue ?? ""}
      onChange={(event) => onChange(event.target.value)}
      type="text"
      autoComplete="off"
      placeholder={_({
        id: "tp5ZaW" /* Enter {0} */,
        values: {
          0: translateApiSettingText({
            i18n,
            text: setting.label,
          }),
        },
      })}
      disabled={disabled}
      autoFocus={hasDraftValue || autoFocus}
    />
  );
}
