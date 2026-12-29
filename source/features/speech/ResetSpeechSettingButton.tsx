import { Trans } from "@lingui/react";
import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.tsx";

interface ResetSpeechSettingButtonProps {
  elementId: string;
  settingName: string;
  defaultValue?: number;
  handleChangeSpeechSetting?: (changes: Record<string, number>) => void;
  onSaveValue: (nextStateOrUpdater: number) => void;
}

/** "Set default" link: resets the agent's value or, in the app settings, the saved one. */
export function ResetSpeechSettingButton({
  elementId,
  settingName,
  defaultValue = 1,
  handleChangeSpeechSetting,
  onSaveValue,
}: ResetSpeechSettingButtonProps) {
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
