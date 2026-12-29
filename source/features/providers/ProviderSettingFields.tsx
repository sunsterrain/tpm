import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, ReactNode, Dispatch, SetStateAction } from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import type { ProviderSettingDefinition } from "../../shared/types";

import { Trans } from "@lingui/react";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";

interface ProviderSettingFieldsProps {
  requiredSettings: ProviderSettingDefinition[];
  renderSettingField: (value: any) => ReactNode;
  autoFocus: boolean;
  optionalSettings: ProviderSettingDefinition[];
  setShowChevronUpIcon: Dispatch<SetStateAction<boolean>>;
  disabled: boolean;
  showChevronUpIcon: boolean;
  optionalSettingCount: number;
}

export function ProviderSettingFields({
  requiredSettings,
  renderSettingField,
  autoFocus,
  optionalSettings,
  setShowChevronUpIcon,
  disabled,
  showChevronUpIcon,
  optionalSettingCount,
}: ProviderSettingFieldsProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {requiredSettings.map((requiredSetting, index) =>
          renderSettingField({
            setting: requiredSetting,
            required: true,
            autoFocus: index === 0 && autoFocus,
            showGuideURL: index === 0,
          }),
        )}
      </div>
      {optionalSettings.length > 0 ? (
        <div className="space-y-2">
          <ProviderSettingsFormOptionalFieldsButton
            data-element-id="provider-settings-form-optional-fields-button"
            type="button"
            onClick={() => setShowChevronUpIcon((previousFlag) => !previousFlag)}
            disabled={disabled}
            className={`${!disabled ? "hover:underline" : ""}`}
          >
            <span>
              {showChevronUpIcon ? (
                <Trans id="Show less" />
              ) : (
                <Trans
                  id="{optionalSettingsCount, plural, one {Optional field (#)} other {Optional fields (#)}}"
                  values={{
                    optionalSettingsCount: optionalSettingCount,
                  }}
                />
              )}
            </span>
            {showChevronUpIcon ? (
              <ChevronUpIcon width={12} height={12} />
            ) : (
              <ChevronDownIcon width={12} height={12} />
            )}
          </ProviderSettingsFormOptionalFieldsButton>
          {showChevronUpIcon ? (
            <OptionalSettingsGroup>
              {optionalSettings.map((optionalSetting) =>
                renderSettingField({
                  setting: optionalSetting,
                  required: false,
                }),
              )}
            </OptionalSettingsGroup>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ProviderSettingsFormOptionalFieldsButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "font-semibold flex items-center gap-2 transition-colors text-xs antialiased text-blue-600 disabled:opacity-50 dark:text-blue-500",
        props.className,
      )}
    />
  );
}

function OptionalSettingsGroup(props: ComponentProps<"div">) {
  return (
    <div
      className="space-y-4 pt-2 border-slate-200 ps-4 ms-1.5 border-s dark:border-slate-800"
      {...props}
    />
  );
}
