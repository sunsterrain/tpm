import type { ProviderSettingDefinition } from "../../shared/types";
import type { ReactNode } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import {
  ProviderSettingsFormOptionalFieldsButton,
  OptionalSettingsGroup,
} from "./ProviderFormFieldElements.tsx";
import { Trans } from "@lingui/react";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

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
    <Stack space="3">
      <Stack space="3">
        {requiredSettings.map((requiredSetting, index) =>
          renderSettingField({
            setting: requiredSetting,
            required: true,
            autoFocus: index === 0 && autoFocus,
            showGuideURL: index === 0,
          }),
        )}
      </Stack>
      {optionalSettings.length > 0 ? (
        <Stack space="2">
          <ProviderSettingsFormOptionalFieldsButton
            data-element-id="provider-settings-form-optional-fields-button"
            type="button"
            onClick={() => setShowChevronUpIcon((previousFlag) => !previousFlag)}
            disabled={disabled}
            underlineOnHover={!disabled}
          >
            <span>
              {showChevronUpIcon ? (
                <Trans id="6lGV3K" /* Show less */ />
              ) : (
                <Trans
                  id="DdOZKu"
                  /* Optional fields ({optionalSettingsCount}) */ values={{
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
        </Stack>
      ) : null}
    </Stack>
  );
}
