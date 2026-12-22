import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { secretEditButtonClasses } from "../ProviderSettings.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ProviderSettingsActionsMenuView } from "./ProviderSettingsActionsMenuView.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsSecretEditButtonView.jsx";
import { handleI18nText } from "./handleI18nText.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProviderSettingsFieldToggleView } from "./ProviderSettingsFieldToggleView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ProviderSettingsCardEditButtonView({
  provider,
  settings,
  draftSettings = {},
  requiredSettings = [],
  optionalSettings = [],
  editing = false,
  loading = false,
  shouldTest = false,
  error,
  variant = "card",
  showActionsMenu = true,
  autoFocus = false,
  onSettingFieldChange,
  onSubmit,
  onCancel,
  onClearSettings,
  onTestConnection,
}) {
  let { i18n, _: _10 } = useLingui(),
    [flag, setFlag] = React.useState(false),
    found = requiredSettings.find(
      (requiredSetting) => settings?.[requiredSetting.name],
    ),
    canClearSettings = !!found,
    matches = canClearSettings && draftSettings[found.name] === undefined,
    htmlFor = requiredSettings[0]
      ? provider.id + requiredSettings[0].name
      : undefined,
    _ =
      canClearSettings &&
      !!onTestConnection &&
      !!(provider.testModelID || provider.testAPIKeyEndpoint),
    value =
      showActionsMenu && (_ || canClearSettings) ? (
        <ProviderSettingsActionsMenuView
          disabled={loading}
          canTestConnection={_}
          canClearSettings={canClearSettings}
          onTestConnection={onTestConnection}
          onClearSettings={onClearSettings}
        />
      ) : null,
    value2 =
      loading && !editing ? (
        <Stack layout="row" className="h-9 w-9" align="center" justify="center">
          <LoadingSpinner width={20} height={20} />
        </Stack>
      ) : (
        value
      ),
    value3 = (
      <Stack minZero grow space="2">
        {requiredSettings.map((requiredSetting, index) => (
          <ProviderSettingsSecretEditButtonView
            provider={provider}
            setting={requiredSetting}
            savedValue={settings?.[requiredSetting.name]}
            draftValue={draftSettings[requiredSetting.name]}
            disabled={loading}
            showEditButton={false}
            autoFocus={autoFocus && index === 0}
            onChange={(event) =>
              onSettingFieldChange?.(requiredSetting.name, event)
            }
            key={requiredSetting.name}
          />
        ))}
      </Stack>
    ),
    value4 =
      matches || value ? (
        <Stack layout="row" noShrink align="center" gap="1">
          {matches ? (
            <button
              data-element-id="provider-settings-card-edit-button"
              type="button"
              disabled={loading}
              onClick={() => onSettingFieldChange?.(found.name, "")}
              className={joinClassNames("shrink-0", secretEditButtonClasses)}
              data-tooltip-id="global"
              data-tooltip-content={_10({
                id: "ePK91l",
              })}
              aria-label={_10({
                id: "ePK91l",
              })}
            >
              <EditPencilIcon className="w-5 h-5" />
            </button>
          ) : null}
          {value2 ? <div className="hidden md:flex">{value2}</div> : null}
        </Stack>
      ) : null;
  return (
    <Stack
      as="form"
      data-element-id="provider-settings-card-form"
      data-element-key={provider.id}
      onSubmit={onSubmit}
      layout="column"
      gap="2"
      className={joinClassNames(
        variant === "popup"
          ? ""
          : "rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-transparent",
      )}
    >
      <Stack
        layout="column"
        gap="2"
        className={joinClassNames(
          variant === "popup"
            ? ""
            : "md:flex-row md:items-center md:justify-between",
        )}
      >
        <Stack
          layout="row"
          align="center"
          gap="2"
          className={joinClassNames(
            "h-fit",
            variant === "popup" ? "shrink-0" : "w-full md:w-[190px]",
          )}
        >
          {variant === "popup" ? (
            <FieldLabel
              htmlFor={htmlFor}
              className="min-w-0"
              truncate
              scale="sm"
              weight="semibold"
            >
              {handleI18nText({
                i18n,
                text: requiredSettings[0]?.label,
              })}{" "}
              <Text tone="error" aria-hidden="true">
                *
              </Text>
            </FieldLabel>
          ) : (
            <ReactJsxRuntime.Fragment>
              <ModelAndProviderIcons
                size="rounded-medium"
                defaultURL={provider.iconURL}
              />
              <FieldLabel
                htmlFor={htmlFor}
                className="min-w-0"
                truncate
                scale="sm"
                weight="semibold"
              >
                {provider.title}
              </FieldLabel>
            </ReactJsxRuntime.Fragment>
          )}
          {provider.guideURL ? (
            <a
              data-element-id="provider-settings-card-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-slate-400 transition-colors hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400"
              data-tooltip-id="global"
              data-tooltip-content={_10({
                id: "R70oN4",
              })}
              aria-label={_10({
                id: "R70oN4",
              })}
            >
              <ExternalLinkIcon className="w-4 h-4" />
            </a>
          ) : null}
          {value2 ? (
            <div className="ms-auto shrink-0 md:hidden">{value2}</div>
          ) : null}
        </Stack>
        <Stack layout="row" minZero grow align="center" gap="2">
          {value3}
          {value4}
        </Stack>
      </Stack>
      {optionalSettings.length > 0 ? (
        <div className={variant === "popup" ? "" : "md:ps-[198px]"}>
          <Button
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() => setFlag((previousFlag) => !previousFlag)}
            weight="semibold"
            layout="row"
            gap="1.5"
            scale="xs"
            className={joinClassNames(
              "text-blue-600 disabled:opacity-50 dark:text-blue-400",
              loading ? "" : "hover:underline",
            )}
          >
            {flag ? (
              <ChevronDownIcon width={12} height={12} />
            ) : (
              <ChevronRightIcon width={12} height={12} />
            )}
            {flag ? <Trans id="NNnsM0" /> : <Trans id="WwlM8F" />}
          </Button>
          {flag ? (
            <div className="ms-1.5 space-y-4 border-s border-slate-200 ps-4 pt-3 dark:border-white/10">
              {optionalSettings.map((optionalSetting) => (
                <ProviderSettingsFieldToggleView
                  provider={provider}
                  setting={optionalSetting}
                  savedValue={settings?.[optionalSetting.name]}
                  draftValue={draftSettings[optionalSetting.name]}
                  disabled={loading}
                  onChange={(event) =>
                    onSettingFieldChange?.(optionalSetting.name, event)
                  }
                  key={optionalSetting.name}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      {editing ? (
        <Stack
          layout="row"
          gap="2"
          mt="2"
          className={joinClassNames(
            variant === "popup" ? "flex-row-reverse" : "md:ps-[198px]",
          )}
        >
          <ReactJsxRuntime.Fragment>
            <ThemedButton
              data-element-id="provider-settings-card-save-button"
              type="submit"
              theme="slate"
              disabled={loading}
              className="flex-1 md:flex-none"
            >
              {loading ? (
                <LoadingSpinner width={16} height={16} />
              ) : (
                <CheckIcon width={16} height={16} />
              )}
              {shouldTest ? <Trans id="S7g7Xb" /> : <Trans id="tfDRzk" />}
            </ThemedButton>
            <ThemedButton
              data-element-id="provider-settings-card-cancel-button"
              type="button"
              theme="transparent"
              disabled={loading}
              className="flex-1 md:flex-none"
              onClick={onCancel}
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
          </ReactJsxRuntime.Fragment>
        </Stack>
      ) : null}
      {error ? (
        <Text
          as="p"
          tone="danger"
          scale="sm"
          mt="1"
          className={joinClassNames(variant === "popup" ? "" : "md:ps-[198px]")}
        >
          {error}
        </Text>
      ) : null}
    </Stack>
  );
}
