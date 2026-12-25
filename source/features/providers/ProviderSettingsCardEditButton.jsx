import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { secretEditButtonClasses } from "./providerSettingsConstants.js";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderSettingsActionsMenu } from "./ProviderSettingsActionsMenu.jsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.jsx";
import { translateApiSettingText } from "./translateApiSettingText.js";
import { ProviderSettingsFieldToggle } from "./ProviderSettingsFieldToggle.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.jsx";
import { ProviderCardLabel } from "../../shared/ui/fields/ProviderCardLabel.jsx";
import {
  ProviderOptionalSettings,
  ProviderSettingsCardAdvancedButton,
} from "./ProviderSettingsCardEditButtonElements.jsx";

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
      <CenteredRow box="9">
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
        {centeredRowNode ? <Box from="medium">{centeredRowNode}</Box> : null}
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
          fitHeight
          className={variant === "popup" ? "shrink-0" : "w-full md:w-[190px]"}
        >
          {variant === "popup" ? (
            <ProviderCardLabel htmlFor={htmlFor}>
              {translateApiSettingText({
                i18n,
                text: requiredSettings[0]?.label,
              })}{" "}
              <Text tone="error" aria-hidden="true">
                *
              </Text>
            </ProviderCardLabel>
          ) : (
            <>
              <ModelAndProviderIcons
                size="rounded-medium"
                defaultURL={provider.iconURL}
              />
              <ProviderCardLabel htmlFor={htmlFor}>
                {provider.title}
              </ProviderCardLabel>
            </>
          )}
          {provider.guideURL ? (
            <GuideIconLink
              data-element-id="provider-settings-card-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              hoverTone="accent"
              data-tooltip-id="global"
              data-tooltip-content={translate({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
              aria-label={translate({
                id: "R70oN4" /* Learn how to get your API key */,
              })}
            >
              <ExternalLinkIcon className="w-4 h-4" />
            </GuideIconLink>
          ) : null}
          {centeredRowNode ? (
            <Box noShrink ms="auto" className="md:hidden">
              {centeredRowNode}
            </Box>
          ) : null}
        </Row>
        <Row minZero grow gap="2">
          {stackNode}
          {rowNode}
        </Row>
      </Column>
      {optionalSettings.length > 0 ? (
        <div className={variant === "popup" ? "" : "md:ps-[198px]"}>
          <ProviderSettingsCardAdvancedButton
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() =>
              setShowChevronDownIcon((previousFlag) => !previousFlag)
            }
            underlineOnHover={!loading}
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
          </ProviderSettingsCardAdvancedButton>
          {showChevronDownIcon ? (
            <ProviderOptionalSettings>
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
            </ProviderOptionalSettings>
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
              grow="equal"
              className="md:flex-none"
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
              grow="equal"
              className="md:flex-none"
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
