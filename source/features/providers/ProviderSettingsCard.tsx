import { type ComponentProps, type MouseEvent, type SubmitEvent, useState } from "react";

import { Button } from "../../shared/ui/Button.tsx";

import { ProviderCardLayout } from "./ProviderCardLayout.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";

import { SecretEditButton } from "./SecretEditButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { useLingui, Trans } from "@lingui/react";
import { ProviderSettingsActionsMenu } from "./ProviderSettingsActionsMenu.tsx";
import { ProviderSettingsSecretEditButton } from "./ProviderSettingsSecretEditButton.tsx";

import { ProviderSettingsFieldToggle } from "./ProviderSettingsFieldToggle.tsx";

import type { Provider, ProviderSettingDefinition } from "../../shared/types";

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
      <div className="flex items-center justify-center h-9 w-9">
        <LoadingSpinner width={20} height={20} />
      </div>
    ) : (
      actionsMenu
    );
  const requiredFields = (
    <div className="min-w-0 flex-1 space-y-2">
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
    </div>
  );
  const editActions =
    canClearSavedSetting || actionsMenu ? (
      <div className="flex items-center shrink-0 gap-1">
        {canClearSavedSetting ? (
          <SecretEditButton
            data-element-id="provider-settings-card-edit-button"
            disabled={loading}
            onClick={() => onSettingFieldChange?.(matchingRequiredSetting.name, "")}
            label={translate("Edit")}
          />
        ) : null}
        {statusOrMenu ? <div className="hidden md:flex">{statusOrMenu}</div> : null}
      </div>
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
        <div className={variant === "popup" ? "" : "md:ps-[198px]"}>
          <Button
            className={`font-semibold flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 disabled:opacity-50 ${!loading ? "hover:underline" : ""}`}
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() => setIsAdvancedOpen((previousFlag) => !previousFlag)}
          >
            {isAdvancedOpen ? (
              <ChevronDownIcon width={12} height={12} />
            ) : (
              <ChevronRightIcon width={12} height={12} />
            )}
            {isAdvancedOpen ? (
              <Trans id="Hide advanced options" />
            ) : (
              <Trans id="Show advanced options" />
            )}
          </Button>
          {isAdvancedOpen ? (
            <div className="border-slate-200 dark:border-white/10 space-y-4 pt-3 ps-4 ms-1.5 border-s">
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
            </div>
          ) : null}
        </div>
      ) : null}
      {editing ? (
        <div
          className={`flex gap-2 mt-2 ${variant === "popup" ? "flex-row-reverse" : ""} ${variant === "popup" ? "" : "md:ps-[198px]"}`}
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
              {shouldTest ? <Trans id={"Test & Save"} /> : <Trans id="Save" />}
            </ThemedButton>
            <ThemedButton
              data-element-id="provider-settings-card-cancel-button"
              type="button"
              theme="transparent"
              disabled={loading}
              className="flex-1 md:flex-none"
              onClick={onCancel}
            >
              <Trans id="Cancel" />
            </ThemedButton>
          </>
        </div>
      ) : null}
      {error ? (
        <p
          className={`text-red-600 dark:text-red-400 text-sm mt-1 ${variant === "popup" ? "" : "md:ps-[198px]"}`}
        >
          {error}
        </p>
      ) : null}
    </ProviderSettingsFrame>
  );
}

function ProviderSettingsFrame({
  plain,
  ...props
}: Omit<ComponentProps<"form">, "plain"> & { plain: boolean }) {
  return (
    <form
      className={`flex flex-col gap-2 ${
        plain
          ? ""
          : "rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-transparent"
      }`}
      {...props}
    />
  );
}
