import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { secretEditButtonClasses } from "../ProviderSettings.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderSettingsActionsMenu } from "./ProviderSettingsActionsMenu.jsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.jsx";
import { translateApiSettingText } from "./handleI18nText.jsx";
import { ProviderSettingsFieldToggle } from "./ProviderSettingsFieldToggle.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ProviderSettingsCardEditButton({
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
  const { i18n, _: translate } = useLingui();
  const [showChevronDownIcon, setShowChevronDownIcon] = useState(false);
  const found = requiredSettings.find(
    (requiredSetting) => settings?.[requiredSetting.name],
  );
  const canClearSettings = !!found;
  const matches = canClearSettings && draftSettings[found.name] === undefined;
  const htmlFor = requiredSettings[0]
    ? provider.id + requiredSettings[0].name
    : undefined;
  const _ =
    canClearSettings &&
    !!onTestConnection &&
    !!(provider.testModelID || provider.testAPIKeyEndpoint);
  const providerSettingsActionsMenuNode =
    showActionsMenu && (_ || canClearSettings) ? (
      <ProviderSettingsActionsMenu
        disabled={loading}
        canTestConnection={_}
        canClearSettings={canClearSettings}
        onTestConnection={onTestConnection}
        onClearSettings={onClearSettings}
      />
    ) : null;
  const centeredRowNode =
    loading && !editing ? (
      <CenteredRow className="h-9 w-9">
        <LoadingSpinner width={20} height={20} />
      </CenteredRow>
    ) : (
      providerSettingsActionsMenuNode
    );
  const stackNode = (
    <Stack minZero grow space="2">
      {requiredSettings.map((requiredSetting, index) => (
        <ProviderSettingsSecretEditButton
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
  );
  const rowNode =
    matches || providerSettingsActionsMenuNode ? (
      <Row noShrink gap="1">
        {matches ? (
          <button
            data-element-id="provider-settings-card-edit-button"
            type="button"
            disabled={loading}
            onClick={() => onSettingFieldChange?.(found.name, "")}
            className={joinClassNames("shrink-0", secretEditButtonClasses)}
            data-tooltip-id="global"
            data-tooltip-content={translate({
              id: "ePK91l" /* Edit */,
            })}
            aria-label={translate({
              id: "ePK91l" /* Edit */,
            })}
          >
            <EditPencilIcon className="w-5 h-5" />
          </button>
        ) : null}
        {centeredRowNode ? (
          <div className="hidden md:flex">{centeredRowNode}</div>
        ) : null}
      </Row>
    ) : null;
  return (
    <Column
      as="form"
      data-element-id="provider-settings-card-form"
      data-element-key={provider.id}
      onSubmit={onSubmit}
      gap="2"
      className={joinClassNames(
        variant === "popup"
          ? ""
          : "rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-transparent",
      )}
    >
      <Column
        gap="2"
        className={joinClassNames(
          variant === "popup"
            ? ""
            : "md:flex-row md:items-center md:justify-between",
        )}
      >
        <Row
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
              {translateApiSettingText({
                i18n,
                text: requiredSettings[0]?.label,
              })}{" "}
              <Text tone="error" aria-hidden="true">
                *
              </Text>
            </FieldLabel>
          ) : (
            <>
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
            </>
          )}
          {provider.guideURL ? (
            <a
              data-element-id="provider-settings-card-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-slate-400 transition-colors hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400"
              data-tooltip-id="global"
              data-tooltip-content={translate({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
              aria-label={translate({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
            >
              <ExternalLinkIcon className="w-4 h-4" />
            </a>
          ) : null}
          {centeredRowNode ? (
            <div className="ms-auto shrink-0 md:hidden">{centeredRowNode}</div>
          ) : null}
        </Row>
        <Row minZero grow gap="2">
          {stackNode}
          {rowNode}
        </Row>
      </Column>
      {optionalSettings.length > 0 ? (
        <div className={variant === "popup" ? "" : "md:ps-[198px]"}>
          <Button
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() =>
              setShowChevronDownIcon((previousFlag) => !previousFlag)
            }
            weight="semibold"
            layout="row"
            gap="1.5"
            scale="xs"
            className={joinClassNames(
              "text-blue-600 disabled:opacity-50 dark:text-blue-400",
              loading ? "" : "hover:underline",
            )}
          >
            {showChevronDownIcon ? (
              <ChevronDownIcon width={12} height={12} />
            ) : (
              <ChevronRightIcon width={12} height={12} />
            )}
            {showChevronDownIcon ? (
              <Trans id="NNnsM0" /* Hide advanced options */ />
            ) : (
              <Trans id="WwlM8F" /* Show advanced options */ />
            )}
          </Button>
          {showChevronDownIcon ? (
            <div className="ms-1.5 space-y-4 border-s border-slate-200 ps-4 pt-3 dark:border-white/10">
              {optionalSettings.map((optionalSetting) => (
                <ProviderSettingsFieldToggle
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
        <Row
          gap="2"
          mt="2"
          className={joinClassNames(
            variant === "popup" ? "flex-row-reverse" : "md:ps-[198px]",
          )}
          align="none"
        >
          <>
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
              {shouldTest ? (
                <Trans id="S7g7Xb" /* Test & Save */ />
              ) : (
                <Trans id="tfDRzk" /* Save */ />
              )}
            </ThemedButton>
            <ThemedButton
              data-element-id="provider-settings-card-cancel-button"
              type="button"
              theme="transparent"
              disabled={loading}
              className="flex-1 md:flex-none"
              onClick={onCancel}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
          </>
        </Row>
      ) : null}
      {error ? (
        <Paragraph
          tone="danger"
          scale="sm"
          mt="1"
          className={joinClassNames(variant === "popup" ? "" : "md:ps-[198px]")}
        >
          {error}
        </Paragraph>
      ) : null}
    </Column>
  );
}
