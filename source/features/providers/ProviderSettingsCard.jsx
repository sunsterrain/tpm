import { tooltip } from "../../shared/ui/tooltip.js";
import { ProviderCardLayout } from "./ProviderCardLayout.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";

import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { secretEditButtonClasses } from "./providerSettingsConstants.js";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderSettingsActionsMenu } from "./ProviderSettingsActionsMenu.jsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.jsx";

import { ProviderSettingsFieldToggle } from "./ProviderSettingsFieldToggle.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Box } from "../../shared/ui/Box.jsx";

import {
  ProviderOptionalSettings,
  ProviderSettingsCardAdvancedButton,
} from "./ProviderSettingsCardElements.jsx";

export function ProviderSettingsCard({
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
  const matchingRequiredSetting = requiredSettings.find(
    (requiredSetting) => settings?.[requiredSetting.name],
  );
  const canClearSettings = !!matchingRequiredSetting;
  const canClearSavedSetting =
    canClearSettings && draftSettings[matchingRequiredSetting.name] === undefined;
  const requiredInputID = requiredSettings[0] ? provider.id + requiredSettings[0].name : undefined;
  const canTestConnection =
    canClearSettings &&
    !!onTestConnection &&
    !!(provider.testModelID || provider.testAPIKeyEndpoint);
  const providerSettingsActionsMenuNode =
    showActionsMenu && (canTestConnection || canClearSettings) ? (
      <ProviderSettingsActionsMenu
        disabled={loading}
        canTestConnection={canTestConnection}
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
          onChange={(event) => onSettingFieldChange?.(requiredSetting.name, event)}
          key={requiredSetting.name}
        />
      ))}
    </Stack>
  );
  const rowNode =
    canClearSavedSetting || providerSettingsActionsMenuNode ? (
      <Row noShrink gap="1">
        {canClearSavedSetting ? (
          <button
            data-element-id="provider-settings-card-edit-button"
            type="button"
            disabled={loading}
            onClick={() => onSettingFieldChange?.(matchingRequiredSetting.name, "")}
            className={joinClassNames("shrink-0", secretEditButtonClasses)}
            {...tooltip(
              translate({
                id: "ePK91l" /* Edit */,
              }),
            )}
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
      <ProviderCardLayout
        variant={variant}
        requiredInputID={requiredInputID}
        requiredSettings={requiredSettings}
        provider={provider}
        centeredRowNode={centeredRowNode}
        stackNode={stackNode}
        rowNode={rowNode}
      />
      {optionalSettings.length > 0 ? (
        <div className={variant === "popup" ? "" : "md:ps-[198px]"}>
          <ProviderSettingsCardAdvancedButton
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() => setShowChevronDownIcon((previousFlag) => !previousFlag)}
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
                  onChange={(event) => onSettingFieldChange?.(optionalSetting.name, event)}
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
          className={joinClassNames(variant === "popup" ? "flex-row-reverse" : "md:ps-[198px]")}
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
