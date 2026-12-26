import { ProviderSettingsFrame } from "./ProviderSettingsCardElements.jsx";
import { ProviderCardLayout } from "./ProviderCardLayout.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";

import { SecretEditButton } from "./SecretEditButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderSettingsActionsMenu } from "./ProviderSettingsActionsMenu.jsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.jsx";

import { ProviderSettingsFieldToggle } from "./ProviderSettingsFieldToggle.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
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
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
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
  const actionsMenu =
    showActionsMenu && (canTestConnection || canClearSettings) ? (
      <ProviderSettingsActionsMenu
        disabled={loading}
        canTestConnection={canTestConnection}
        canClearSettings={canClearSettings}
        onTestConnection={onTestConnection}
        onClearSettings={onClearSettings}
      />
    ) : null;
  const statusOrMenu =
    loading && !editing ? (
      <CenteredRow box="9">
        <LoadingSpinner width={20} height={20} />
      </CenteredRow>
    ) : (
      actionsMenu
    );
  const requiredFields = (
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
  const editActions =
    canClearSavedSetting || actionsMenu ? (
      <Row noShrink gap="1">
        {canClearSavedSetting ? (
          <SecretEditButton
            data-element-id="provider-settings-card-edit-button"
            disabled={loading}
            onClick={() => onSettingFieldChange?.(matchingRequiredSetting.name, "")}
            label={translate({
              id: "ePK91l" /* Edit */,
            })}
          />
        ) : null}
        {statusOrMenu ? <Box from="medium">{statusOrMenu}</Box> : null}
      </Row>
    ) : null;
  return (
    <ProviderSettingsFrame
      data-element-id="provider-settings-card-form"
      data-element-key={provider.id}
      onSubmit={onSubmit}
      plain={variant === "popup"}
    >
      <ProviderCardLayout
        variant={variant}
        requiredInputID={requiredInputID}
        requiredSettings={requiredSettings}
        provider={provider}
        statusOrMenu={statusOrMenu}
        requiredFields={requiredFields}
        editActions={editActions}
      />
      {optionalSettings.length > 0 ? (
        <Box psMd={variant === "popup" ? undefined : "198px"}>
          <ProviderSettingsCardAdvancedButton
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() => setIsAdvancedOpen((previousFlag) => !previousFlag)}
            underlineOnHover={!loading}
          >
            {isAdvancedOpen ? (
              <ChevronDownIcon width={12} height={12} />
            ) : (
              <ChevronRightIcon width={12} height={12} />
            )}
            {isAdvancedOpen ? (
              <Trans id="NNnsM0" /* Hide advanced options */ />
            ) : (
              <Trans id="WwlM8F" /* Show advanced options */ />
            )}
          </ProviderSettingsCardAdvancedButton>
          {isAdvancedOpen ? (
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
        </Box>
      ) : null}
      {editing ? (
        <Row
          gap="2"
          mt="2"
          direction={variant === "popup" ? "row-reverse" : undefined}
          psMd={variant === "popup" ? undefined : "198px"}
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
        <Paragraph tone="danger" scale="sm" mt="1" psMd={variant === "popup" ? undefined : "198px"}>
          {error}
        </Paragraph>
      ) : null}
    </ProviderSettingsFrame>
  );
}
