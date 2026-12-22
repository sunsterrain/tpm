import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { handleI18nText } from "../ProviderSettings.jsx";
import { splitProviderSettings, maskSecret } from "../ProviderCatalog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ProviderFormField({
  provider,
  settings,
  draftSettings = {},
  onSettingFieldChange,
  disabled = false,
  showCancelEditButton = true,
  autoFocus = false,
}) {
  let { i18n } = useLingui(),
    [flag, setFlag] = React.useState(false),
    ref = React.useRef(null),
    { optionalSettings, requiredSettings } = React.useMemo(
      () => splitProviderSettings(provider),
      [provider],
    ),
    length = optionalSettings.length,
    callback = ({ field, value }) => {
      onSettingFieldChange?.(field, value);
    };
  React.useEffect(() => {
    if (autoFocus && ref.current) {
      ref.current.focus();
      ref.current.select?.();
    }
  }, [autoFocus]);
  let callback2 = ({
    setting,
    required = false,
    autoFocus: autoFocus2,
    showGuideURL,
  }) => {
    let setting2 = settings?.[setting.name] || "",
      value = draftSettings?.hasOwnProperty(setting.name),
      matches = setting.type === "password",
      draftSetting = draftSettings?.[setting.name],
      value2 = value
        ? draftSetting !== undefined
          ? draftSetting
          : ""
        : setting2,
      isMissing = setting2 && !value,
      maskSecretResult = matches ? maskSecret(setting2) : setting2,
      isMissing2 = setting2 && !value;
    if (setting.type === "boolean") {
      let flag2 = settings?.[setting.name],
        enabled = value
          ? !!draftSetting
          : !!(typeof flag2 == "boolean" ? flag2 : setting.defaultValue);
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
                <Text tone="error" className="ms-1">
                  *
                </Text>
              ) : null}
            </FieldLabel>
            {setting.description ? (
              <Paragraph
                scale="xs"
                tone="body"
                className="leading-5 text-balance"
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
            setEnabled={(value3) =>
              callback({
                field: setting.name,
                value: value3,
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
              <Text tone="error" className="ms-1">
                *
              </Text>
            ) : null}
          </span>
          {provider.guideURL && showGuideURL ? (
            <a
              data-element-id="provider-settings-form-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-slate-400 transition-colors hover:text-blue-500 dark:text-slate-500 dark:hover:text-blue-400"
              data-tooltip-id="global"
              data-tooltip-content={CoreI18n._({
                id: "R70oN4",
              })}
              aria-label={CoreI18n._({
                id: "R70oN4",
              })}
            >
              <ExternalLinkIcon width={14} height={14} />
            </a>
          ) : null}
        </FieldLabel>
        {setting.description ? (
          <Paragraph scale="xs" tone="body" className="leading-5">
            {handleI18nText({
              i18n,
              text: setting.description,
            })}
          </Paragraph>
        ) : null}
        {isMissing ? (
          <div className="mt-2 rounded-xl h-11 w-full overflow-hidden text-start cursor-text bg-slate-200/60 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow border-none focus:ring-inset py-2 border border-gray-300  sm:text-sm dark:border-gray-500 dark:bg-zinc-700  flex items-center gap-2 min-w-0">
            <Text dir="ltr" truncate>
              {maskSecretResult}
            </Text>
            {isMissing2 ? (
              <button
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
                className={joinClassNames(
                  "ms-auto text-blue-500 whitespace-nowrap disabled:opacity-50",
                  disabled ? "" : "hover:underline",
                )}
              >
                <Trans id="o-XJ9D" />
              </button>
            ) : null}
          </div>
        ) : (
          <Row mt="2" gap="2" align="none">
            <Field
              dir="ltr"
              data-element-id="provider-settings-form-field-input"
              id={provider.id + setting.name}
              ref={autoFocus2 ? ref : null}
              variant="inset"
              rounded="xl"
              layout="plain"
              padding="x4"
              fullWidth
              text="sm"
              className="h-11 placeholder:opacity-50"
              value={value2}
              onChange={(event) =>
                callback({
                  field: setting.name,
                  value: event.target.value,
                })
              }
              type="text"
              autoComplete="off"
              placeholder={setting.placeholder || ""}
              disabled={disabled}
              autoFocus={value || autoFocus2}
            />
            {showCancelEditButton && value ? (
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
                <Trans id="dEgA5A" />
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
          callback2({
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
            onClick={() => setFlag((previousFlag) => !previousFlag)}
            disabled={disabled}
            weight="semibold"
            layout="row"
            gap="2"
            transition="colors"
            scale="xs"
            antialiased
            className={joinClassNames(
              "text-blue-600 dark:text-blue-500 disabled:opacity-50",
              disabled ? "" : "hover:underline",
            )}
          >
            <span>
              {flag ? (
                <Trans id="6lGV3K" />
              ) : (
                <Trans
                  id="DdOZKu"
                  values={{
                    optionalSettingsCount: length,
                  }}
                />
              )}
            </span>
            {flag ? (
              <ChevronUpIcon width={12} height={12} />
            ) : (
              <ChevronDownIcon width={12} height={12} />
            )}
          </Button>
          {flag ? (
            <div className="pt-2 border-s border-slate-200 dark:border-slate-800 ms-1.5 ps-4 space-y-4">
              {optionalSettings.map((optionalSetting) =>
                callback2({
                  setting: optionalSetting,
                  required: false,
                }),
              )}
            </div>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
