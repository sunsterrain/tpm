import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { isMaskedSecret } from "../Toolbox.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";

import { BlockFieldLabel } from "../components/fields/BlockFieldLabel.jsx";
import { InsetSelectField } from "../components/fields/InsetSelectField.jsx";
const className =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";
function PluginUserSettingsForm({
  userSettings,
  entries,
  onSave,
  readOnly,
  showInput = true,
}) {
  const [settingsDraft, setSettingsDraft] = useState(entries);
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const handleClick = async () => {
    setShowLoadingSpinner(true);
    try {
      await onSave(settingsDraft);
    } catch (error) {
      console.error(error);
    }
    setShowLoadingSpinner(false);
  };
  useEffect(() => {
    setSettingsDraft(entries);
  }, [entries]);
  const hasChanges = Object.keys(settingsDraft).some(
    (item) => settingsDraft[item] !== entries[item],
  );
  return (
    <Column gap="4">
      {(userSettings || []).length === 0 ? (
        <Paragraph layout="center" tone="soft" padding="4">
          <Trans id="saqKEO" /* This plugin does not require any settings. */ />
        </Paragraph>
      ) : null}
      <Stack space="2">
        {(userSettings || []).map((userSetting, index) => (
          <Column
            data-element-id="plugins-user-settings-item"
            data-element-key={userSetting.name}
            gap="2"
            key={index}
          >
            <div>
              <BlockFieldLabel
                className={joinClassNames(
                  userSetting.required && !settingsDraft[userSetting.name]
                    ? "text-red-600 dark:text-red-400"
                    : "",
                )}
              >
                {userSetting.label}
                {userSetting.required ? " *" : ""}
              </BlockFieldLabel>
              {userSetting.description ? (
                <MutedCaptionBlock>{userSetting.description}</MutedCaptionBlock>
              ) : null}
            </div>
            {showInput ? (
              <>
                {userSetting.type === "enum" ? (
                  <InsetSelectField
                    data-element-id="plugins-user-settings-select"
                    id="model"
                    variant="inset"
                    value={settingsDraft[userSetting.name]}
                    onChange={(event) => {
                      setSettingsDraft((previousState) => ({
                        ...previousState,
                        [userSetting.name]: event.target.value,
                      }));
                    }}
                    disabled={showLoadingSpinner || readOnly}
                  >
                    <option value={""}>
                      <Trans id="nMAlk3" /* (Default) */ />
                    </option>
                    {(userSetting.values || []).map((optionValue, index) => (
                      <option value={optionValue} key={index}>
                        {userSetting.valueLabels?.[optionValue] ?? optionValue}
                      </option>
                    ))}
                  </InsetSelectField>
                ) : userSetting.type === "password" ||
                  isMaskedSecret(entries[userSetting.name]) ? (
                  <SecretInput
                    data-element-id="plugins-user-settings-secret-input"
                    type={userSetting.type || "text"}
                    placeholder={userSetting.placeholder || userSetting.label}
                    className={className}
                    value={settingsDraft[userSetting.name]}
                    disabled={showLoadingSpinner || readOnly}
                    onChange={(event) => {
                      setSettingsDraft((previousState) => ({
                        ...previousState,
                        [userSetting.name]: event,
                      }));
                    }}
                  />
                ) : (
                  <input
                    data-element-id="plugins-user-settings-input"
                    type={userSetting.type || "text"}
                    placeholder={userSetting.placeholder || userSetting.label}
                    className={className}
                    autoComplete="new-password"
                    data-1p-ignore={true}
                    data-lpignore="true"
                    value={settingsDraft[userSetting.name] || ""}
                    disabled={showLoadingSpinner || readOnly}
                    onChange={(event) => {
                      const NumberResult =
                        userSetting.type === "number"
                          ? Number(event.target.value)
                          : event.target.value;
                      setSettingsDraft((previousState) => ({
                        ...previousState,
                        [userSetting.name]: NumberResult,
                      }));
                    }}
                  />
                )}
              </>
            ) : null}
          </Column>
        ))}
      </Stack>
      {readOnly || (userSettings || []).length === 0 ? null : (
        <ThemedButton
          data-element-id="plugins-user-settings-save-button"
          onClick={handleClick}
          disabled={!hasChanges || showLoadingSpinner || readOnly}
          type="submit"
          theme="blue"
          fitWidth
        >
          {showLoadingSpinner ? <LoadingSpinner /> : null}
          <span>
            <Trans id="tfDRzk" /* Save */ />
          </span>
        </ThemedButton>
      )}
    </Column>
  );
}
export { PluginUserSettingsForm };
