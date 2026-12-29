import { ProviderSettingsFrame } from "./ProviderSettingsCardElements.tsx";
import { ProviderCardLayout } from "./ProviderCardLayout.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";

import { SecretEditButton } from "./SecretEditButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderSettingsActionsMenu } from "./ProviderSettingsActionsMenu.tsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.tsx";

import { ProviderSettingsFieldToggle } from "./ProviderSettingsFieldToggle.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";

import {
  ProviderOptionalSettings,
  ProviderSettingsCardAdvancedButton,
} from "./ProviderSettingsCardElements.tsx";
import type { Provider, ProviderSettingDefinition } from "../../shared/types";
import type { MouseEvent, SubmitEvent } from "react";

interface ProviderSettingsCardProps {
  provider: Provider;
  settings: any;
  draftSettings?: Record<string, any>;
  requiredSettings?: ProviderSettingDefinition[];
  optionalSettings?: ProviderSettingDefinition[];
  editing?: boolean;
  loading?: boolean;
  shouldTest?: boolean;
  error: string;
  variant?: "popup" | "card";
  showActionsMenu?: boolean;
  autoFocus?: boolean;
  onSettingFieldChange: ((...args: any[]) => void) | null | undefined;
  onSubmit: (event: SubmitEvent<any>) => void;
  onCancel: (event: MouseEvent<any>) => void;
  onClearSettings: () => void;
  onTestConnection?: () => void;
}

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
}: ProviderSettingsCardProps) {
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
