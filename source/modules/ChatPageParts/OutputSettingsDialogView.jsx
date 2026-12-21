import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { ClearOutputSettingsButtonView } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { OutputFormatSettings } from "./OutputFormatSettings.jsx";
import { OutputToneSettingContainerView } from "./OutputToneSettingContainerView.jsx";
import { OutputWritingSettingContainerView } from "./OutputWritingSettingContainerView.jsx";
import { OutputLanguageSettings } from "./OutputLanguageSettings.jsx";
import { OutputCustomInstructionsSettingContainerView } from "./OutputCustomInstructionsSettingContainerView.jsx";
export function OutputSettingsDialogView({
  open,
  setOpen,
  outputFormat,
  setOutputFormat,
  outputTone,
  setOutputTone,
  outputStyle,
  setOutputStyle,
  outputLanguage,
  setOutputLanguage,
  outputCustomInstructions,
  setOutputCustomInstructions,
  customInstructionsMaxLength,
}) {
  let [outputCustomInstructions2, setOutputCustomInstructions2] =
    React.useState(outputCustomInstructions);
  React.useEffect(() => {
    open && setOutputCustomInstructions2(outputCustomInstructions);
  }, [open, outputCustomInstructions]);
  let setOpen2 = (open2) => {
    open2 || setOutputCustomInstructions(outputCustomInstructions2.trim());
    setOpen(open2);
  };
  return (
    <AppDialog
      data-element-id="output-settings-dialog"
      open={open}
      setOpen={setOpen2}
      title={i18n._({
        id: "WKm6XW",
      })}
      showCloseButton={false}
    >
      <div className="space-y-4 my-4">
        <div className="text-gray-500 text-sm">
          <Trans
            id="Ns55mB"
            components={{
              0: <b />,
            }}
          />
        </div>
        <OutputFormatSettings
          outputFormat={outputFormat}
          setOutputFormat={setOutputFormat}
        />
        <OutputToneSettingContainerView
          outputTone={outputTone}
          setOutputTone={setOutputTone}
        />
        <OutputWritingSettingContainerView
          outputStyle={outputStyle}
          setOutputStyle={setOutputStyle}
        />
        <OutputLanguageSettings
          outputLanguage={outputLanguage}
          setOutputLanguage={setOutputLanguage}
        />
        <OutputCustomInstructionsSettingContainerView
          outputCustomInstructions={outputCustomInstructions2}
          setOutputCustomInstructions={setOutputCustomInstructions2}
          maxLength={customInstructionsMaxLength}
        />
        <ClearOutputSettingsButtonView
          setOutputTone={setOutputTone}
          setOutputLanguage={setOutputLanguage}
          setOutputStyle={setOutputStyle}
          setOutputFormat={setOutputFormat}
          setOutputCustomInstructions={setOutputCustomInstructions2}
        />
        <ThemedButton
          data-element-id="output-settings-done-button"
          className="w-full"
          onClick={() => setOpen2(false)}
        >
          <Trans id="DPfwMq" />
        </ThemedButton>
      </div>
    </AppDialog>
  );
}
