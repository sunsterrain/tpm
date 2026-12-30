import { useMemo, useState } from "react";

import { Trans } from "@lingui/react";

import type { Provider } from "../../shared/types";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { splitProviderSettings } from "./ProviderCatalog.ts";
import { ProviderSettingField } from "./ProviderSettingField.tsx";

interface ProviderSettingsFormProps {
  provider: Provider;
  settings: any;
  draftSettings?: Record<string, any>;
  /** `null` drops the draft of that setting. */
  onSettingFieldChange: (settingName: string, value: any) => void;
  disabled?: boolean;
  showCancelEditButton?: boolean;
  autoFocus?: boolean;
}

/** The settings of a provider: the required ones, then the optional ones behind a button. */
export function ProviderSettingsForm({
  provider,
  settings,
  draftSettings = {},
  onSettingFieldChange,
  disabled = false,
  showCancelEditButton = true,
  autoFocus = false,
}: ProviderSettingsFormProps) {
  const [showsOptionalSettings, setShowsOptionalSettings] = useState(false);
  const { optionalSettings, requiredSettings } = useMemo(
    () => splitProviderSettings(provider),
    [provider],
  );
  const fieldProps = {
    providerID: provider.id,
    settings,
    draftSettings,
    onSettingFieldChange,
    disabled,
    showCancelEditButton,
  };
  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {requiredSettings.map((setting, index) => (
          <ProviderSettingField
            key={setting.name}
            setting={setting}
            required
            autoFocus={index === 0 && autoFocus}
            guideURL={index === 0 ? provider.guideURL : undefined}
            {...fieldProps}
          />
        ))}
      </div>
      {optionalSettings.length > 0 ? (
        <div className="space-y-2">
          <Button
            data-element-id="provider-settings-form-optional-fields-button"
            type="button"
            onClick={() => setShowsOptionalSettings((isShown) => !isShown)}
            disabled={disabled}
            className={`font-semibold flex items-center gap-2 transition-colors text-xs antialiased text-blue-600 disabled:opacity-50 dark:text-blue-500 ${!disabled ? "hover:underline" : ""}`}
          >
            <span>
              {showsOptionalSettings ? (
                <Trans id="Show less" />
              ) : (
                <Trans
                  id="{optionalSettingsCount, plural, one {Optional field (#)} other {Optional fields (#)}}"
                  values={{ optionalSettingsCount: optionalSettings.length }}
                />
              )}
            </span>
            {showsOptionalSettings ? (
              <ChevronUpIcon width={12} height={12} />
            ) : (
              <ChevronDownIcon width={12} height={12} />
            )}
          </Button>
          {showsOptionalSettings ? (
            <div className="space-y-4 pt-2 border-slate-200 ps-4 ms-1.5 border-s dark:border-slate-800">
              {optionalSettings.map((setting) => (
                <ProviderSettingField key={setting.name} setting={setting} {...fieldProps} />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
