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
import { useEffect, useMemo, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.tsx";
import { ProviderFieldLabel } from "./ui/ProviderFieldLabel.tsx";
import {
  ChangeSection,
  ProviderFieldHint,
  ProviderFormFieldProviderFieldLabel,
  ProviderSettingsFormChangeButton,
  ProviderSettingsFormField,
  ProviderSettingsFormFieldItem,
} from "./ProviderFormFieldElements.tsx";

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
        <ProviderSettingsFormFieldItem
          data-element-id="provider-settings-form-field-item"
          data-element-key={setting.name}
          key={setting.name}
        >
          <Column grow>
            <ProviderFieldLabel htmlFor={provider.id + setting.name}>
              {translateApiSettingText({
                i18n,
                text: setting.label,
              })}
              {required ? (
                <Text tone="error" ms="1">
                  *
                </Text>
              ) : null}
            </ProviderFieldLabel>
            {setting.description ? (
              <ProviderFieldHint>
                {translateApiSettingText({
                  i18n,
                  text: setting.description,
                })}
              </ProviderFieldHint>
            ) : null}
          </Column>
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
        </ProviderSettingsFormFieldItem>
      );
    }
    return (
      <Stack
        data-element-id="provider-settings-form-field-item"
        data-element-key={setting.name}
        layout="column"
        key={setting.name}
      >
        <ProviderFormFieldProviderFieldLabel htmlFor={provider.id + setting.name}>
          <span>
            {translateApiSettingText({
              i18n,
              text: setting.label,
            })}
            {required ? (
              <Text tone="error" ms="1">
                *
              </Text>
            ) : null}
          </span>
          {provider.guideURL && showGuideURL ? (
            <GuideIconLink
              data-element-id="provider-settings-form-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              {...tooltip(
                CoreI18n._({
                  id: "R70oN4" /* Learn how to get your API key */,
                }),
              )}
              aria-label={CoreI18n._({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
            >
              <ExternalLinkIcon width={14} height={14} />
            </GuideIconLink>
          ) : null}
        </ProviderFormFieldProviderFieldLabel>
        {setting.description ? (
          <Paragraph scale="xs" tone="body" leading="5">
            {translateApiSettingText({
              i18n,
              text: setting.description,
            })}
          </Paragraph>
        ) : null}
        {showsSavedValue ? (
          <ChangeSection>
            <Text dir="ltr" truncate>
              {displayedValue}
            </Text>
            {canClear ? (
              <ProviderSettingsFormChangeButton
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
                underlineOnHover={!disabled}
              >
                <Trans id="o-XJ9D" /* Change */ />
              </ProviderSettingsFormChangeButton>
            ) : null}
          </ChangeSection>
        ) : (
          <Row mt="2" gap="2" align="none">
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
                <Trans id="dEgA5A" /* Cancel */ />
              </ThemedButton>
            ) : null}
          </Row>
        )}
      </Stack>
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
