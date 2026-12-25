import { Stack } from "../../shared/ui/Stack.jsx";
import {
  ProviderSettingsFormOptionalFieldsButton,
  OptionalSettingsGroup,
} from "./ProviderFormFieldElements.jsx";
import { Trans } from "@lingui/react";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";

export function ProviderSettingFields({
  requiredSettings,
  renderSettingField,
  autoFocus,
  optionalSettings,
  setShowChevronUpIcon,
  disabled,
  showChevronUpIcon,
  optionalSettingCount,
}) {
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
