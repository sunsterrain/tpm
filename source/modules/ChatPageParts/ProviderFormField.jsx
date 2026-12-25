import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import "../ChatPage.jsx";
import "../ChatUtilities.jsx";
import { handleI18nText } from "../ProviderSettings.jsx";
import { splitProviderSettings, maskSecret } from "../ProviderCatalog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useMemo, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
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
        <Stack
          data-element-id="provider-settings-form-field-item"
          data-element-key={setting.name}
          layout="row"
          align="center"
          gap="3"
          py="2"
          key={setting.name}
        >
          <Column grow>
            <FieldLabel
              htmlFor={provider.id + setting.name}
              tone="strong"
              scale="sm"
              weight="semibold"
              leading="5"
              className="antialiased"
            >
              {handleI18nText({
                i18n,
                text: setting.label,
              })}
              {required ? (
                <Text tone="error" ms="1">
                  *
                </Text>
              ) : null}
            </FieldLabel>
            {setting.description ? (
              <Paragraph
                scale="xs"
                tone="body"
                leading="5"
                className="text-balance"
              >
                {handleI18nText({
                  i18n,
                  text: setting.description,
                })}
              </Paragraph>
            ) : null}
          </Column>
          <ConfigurableToggleSwitch
            data-element-id="provider-settings-form-field-toggle"
            ariaLabel={setting.label}
            locked={disabled}
            enabled={enabled}
            setEnabled={(enabled) =>
              handleSettingFieldChange({
                field: setting.name,
                inputValue: enabled,
              })
            }
          />
        </Stack>
      );
    }
    return (
      <Stack
        data-element-id="provider-settings-form-field-item"
        data-element-key={setting.name}
        layout="column"
        key={setting.name}
      >
        <FieldLabel
          htmlFor={provider.id + setting.name}
          tone="strong"
          scale="sm"
          weight="semibold"
          gap="2"
          leading="5"
          className="flex items-center antialiased"
        >
          <span>
            {handleI18nText({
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
            <Anchor
              data-element-id="provider-settings-form-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              tone="faint"
              hoverTone="accentLight"
              noShrink
              transition="colors"
              data-tooltip-id="global"
              data-tooltip-content={CoreI18n._({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
              aria-label={CoreI18n._({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
            >
              <ExternalLinkIcon width={14} height={14} />
            </Anchor>
          ) : null}
        </FieldLabel>
        {setting.description ? (
          <Paragraph scale="xs" tone="body" leading="5">
            {handleI18nText({
              i18n,
              text: setting.description,
            })}
          </Paragraph>
        ) : null}
        {isMissing ? (
          <Stack
            textSize="field"
            tone="strong"
            layout="row"
            align="center"
            gap="2"
            fullWidth
            minZero
            rounded="xl"
            textAlign="start"
            mt="2"
            px="3"
            py="2"
            overflow="hidden"
            bordered
            line="medium"
            h="11"
            growToFill
            className="cursor-text bg-slate-200/60 dark:bg-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none focus:ring-inset dark:border-gray-500 dark:bg-zinc-700"
          >
            <Text dir="ltr" truncate>
              {maskSecretResult}
            </Text>
            {isMissing2 ? (
              <Button
                data-element-id="provider-settings-form-change-button"
                type="button"
                disabled={disabled}
                onClick={() =>
                  (({ field, isPassword }) => {
                    onSettingFieldChange?.(
                      field,
                      isPassword ? "" : settings?.[field] || "",
                    );
                  })({
                    field: setting.name,
                    isPassword: matches,
                  })
                }
                wrap="nowrap"
                tone="accentLight"
                fadedWhenDisabled
                ms="auto"
                underlineOnHover={!disabled}
              >
                <Trans id="o-XJ9D" /* Change */ />
              </Button>
            ) : null}
          </Stack>
        ) : (
          <Row mt="2" gap="2" align="none">
            <Field
              dir="ltr"
              data-element-id="provider-settings-form-field-input"
              id={provider.id + setting.name}
              ref={autoFocus ? ref : null}
              variant="inset"
              rounded="xl"
              layout="plain"
              padding="x4"
              fullWidth
              text="sm"
              h="11"
              className="placeholder:opacity-50"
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
                onClick={() =>
                  (({ field }) => {
                    onSettingFieldChange?.(field, null);
                  })({
                    field: setting.name,
                  })
                }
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
          <Button
            data-element-id="provider-settings-form-optional-fields-button"
            type="button"
            onClick={() =>
              setShowChevronUpIcon((previousFlag) => !previousFlag)
            }
            disabled={disabled}
            weight="semibold"
            layout="row"
            gap="2"
            transition="colors"
            scale="xs"
            antialiased
            tone="accent"
            fadedWhenDisabled
            underlineOnHover={!disabled}
            className="dark:text-blue-500"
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
          </Button>
          {showChevronUpIcon ? (
            <Box
              space="4"
              pt="2"
              line="slateLight"
              ps="4"
              ms="1.5"
              sideLine="start"
              className="dark:border-slate-800"
            >
              {optionalSettings.map((optionalSetting) =>
                renderStack({
                  setting: optionalSetting,
                  required: false,
                }),
              )}
            </Box>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
