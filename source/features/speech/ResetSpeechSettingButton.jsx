import { Trans } from "@lingui/react";
import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.jsx";

/** "Set default" link: resets the agent's value or, in the app settings, the saved one. */
export function ResetSpeechSettingButton({
  elementId,
  settingName,
  defaultValue = 1,
  handleChangeSpeechSetting,
  onSaveValue,
}) {
  return (
    <UnderlineButton
      data-element-id={elementId}
      onClick={() =>
        handleChangeSpeechSetting
          ? handleChangeSpeechSetting({ [settingName]: defaultValue })
          : onSaveValue(defaultValue)
      }
    >
      <Trans id="qRsPIT" /* Set default */ />
    </UnderlineButton>
  );
}
