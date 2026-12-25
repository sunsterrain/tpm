import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { translateApiSettingText } from "./translateApiSettingText.js";
import { splitProviderSettings, maskSecret } from "./ProviderCatalog.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useMemo, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.jsx";
import { ProviderFieldLabel } from "../../shared/ui/fields/ProviderFieldLabel.jsx";
import {
  ChangeSection,
  OptionalSettingsGroup,
  ProviderFieldHint,
  ProviderFormFieldProviderFieldLabel,
  ProviderSettingsFormChangeButton,
  ProviderSettingsFormField,
  ProviderSettingsFormFieldItem,
  ProviderSettingsFormOptionalFieldsButton,
} from "./ProviderFormFieldElements.jsx";

export function ProviderFormField({
  provider,
  settings,
  draftSettings = {},
  onSettingFieldChange,
  disabled = false,
  showCancelEditButton = true,
  autoFocus = false,
}) {
  const { i18n } = useLingui();
  const [showChevronUpIcon, setShowChevronUpIcon] = useState(false);
  const ref = useRef(null);
  const { optionalSettings, requiredSettings } = useMemo(
    () => splitProviderSettings(provider),
    [provider],
  );
  const length = optionalSettings.length;
  const handleSettingFieldChange = ({ field, inputValue }) => {
    onSettingFieldChange?.(field, inputValue);
  };
  useEffect(() => {
    if (autoFocus && ref.current) {
      ref.current.focus();
      ref.current.select?.();
    }
  }, [autoFocus]);
  const renderStack = ({
    setting,
    required = false,
    autoFocus,
    showGuideURL,
  }) => {
    const setting2 = settings?.[setting.name] || "";
    const hasDraftSetting = draftSettings?.hasOwnProperty(setting.name);
    const matches = setting.type === "password";
    const draftSetting = draftSettings?.[setting.name];
    const draftSetting2 = hasDraftSetting
      ? draftSetting !== undefined
        ? draftSetting
        : ""
      : setting2;
    const isMissing = setting2 && !hasDraftSetting;
    const maskSecretResult = matches ? maskSecret(setting2) : setting2;
    const isMissing2 = setting2 && !hasDraftSetting;
    if (setting.type === "boolean") {
      const setting2 = settings?.[setting.name];
      const enabled = hasDraftSetting
        ? !!draftSetting
        : !!(typeof setting2 == "boolean" ? setting2 : setting.defaultValue);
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
        <ProviderFormFieldProviderFieldLabel
          htmlFor={provider.id + setting.name}
        >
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
              data-tooltip-id="global"
              data-tooltip-content={CoreI18n._({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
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
        {isMissing ? (
          <ChangeSection>
            <Text dir="ltr" truncate>
              {maskSecretResult}
            </Text>
            {isMissing2 ? (
              <ProviderSettingsFormChangeButton
                data-element-id="provider-settings-form-change-button"
                type="button"
                disabled={disabled}
                onClick={() => {
                  const startEditingSecretField = ({ field, isPassword }) => {
                    onSettingFieldChange?.(
                      field,
                      isPassword ? "" : settings?.[field] || "",
                    );
                  };
                  return startEditingSecretField({
                    field: setting.name,
                    isPassword: matches,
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
              ref={autoFocus ? ref : null}
              value={draftSetting2}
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
                  const cancelEditingSecretField = ({ field }) => {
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
    <Stack space="3">
      <Stack space="3">
        {requiredSettings.map((requiredSetting, index) =>
          renderStack({
            setting: requiredSetting,
            required: true,
            autoFocus: index === 0 && autoFocus,
            showGuideURL: index === 0,
          }),
        )}
      </Stack>
      {optionalSettings.length > 0 ? (
        <Stack space="2">
          <ProviderSettingsFormOptionalFieldsButton
            data-element-id="provider-settings-form-optional-fields-button"
            type="button"
            onClick={() =>
              setShowChevronUpIcon((previousFlag) => !previousFlag)
            }
            disabled={disabled}
            underlineOnHover={!disabled}
          >
            <span>
              {showChevronUpIcon ? (
                <Trans id="6lGV3K" /* Show less */ />
              ) : (
                <Trans
                  id="DdOZKu"
                  /* Optional fields ({optionalSettingsCount}) */ values={{
                    optionalSettingsCount: length,
                  }}
                />
              )}
            </span>
            {showChevronUpIcon ? (
              <ChevronUpIcon width={12} height={12} />
            ) : (
              <ChevronDownIcon width={12} height={12} />
            )}
          </ProviderSettingsFormOptionalFieldsButton>
          {showChevronUpIcon ? (
            <OptionalSettingsGroup>
              {optionalSettings.map((optionalSetting) =>
                renderStack({
                  setting: optionalSetting,
                  required: false,
                }),
              )}
            </OptionalSettingsGroup>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
