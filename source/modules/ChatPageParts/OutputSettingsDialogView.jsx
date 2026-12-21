import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { DialogApi, Locale, Translation, ClearOutputSettingsButtonView, ThemedButtonApi } from "../ChatPage.jsx";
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
  customInstructionsMaxLength
}) {
  let [outputCustomInstructions2, setOutputCustomInstructions2] = (0, React.useState)(outputCustomInstructions);
  (0, React.useEffect)(() => {
    open && setOutputCustomInstructions2(outputCustomInstructions);
  }, [open, outputCustomInstructions]);
  let b = e => {
    e || setOutputCustomInstructions(outputCustomInstructions2.trim()), setOpen(e);
  };
  return <DialogApi.f data-element-id={"output-settings-dialog"} open={open} setOpen={b} title={Locale.f._({
    id: "WKm6XW"
  })} showCloseButton={false}>
      {<div className={"space-y-4 my-4"}>
          {[<div className={"text-gray-500 text-sm"}>
              {<Translation.O id={"Ns55mB"} components={{
          0: <b />
        }} />}
            </div>, <OutputFormatSettings outputFormat={outputFormat} setOutputFormat={setOutputFormat} />, <OutputToneSettingContainerView outputTone={outputTone} setOutputTone={setOutputTone} />, <OutputWritingSettingContainerView outputStyle={outputStyle} setOutputStyle={setOutputStyle} />, <OutputLanguageSettings outputLanguage={outputLanguage} setOutputLanguage={setOutputLanguage} />, <OutputCustomInstructionsSettingContainerView outputCustomInstructions={outputCustomInstructions2} setOutputCustomInstructions={setOutputCustomInstructions2} maxLength={customInstructionsMaxLength} />, <ClearOutputSettingsButtonView setOutputTone={setOutputTone} setOutputLanguage={setOutputLanguage} setOutputStyle={setOutputStyle} setOutputFormat={setOutputFormat} setOutputCustomInstructions={setOutputCustomInstructions2} />, <ThemedButton data-element-id={"output-settings-done-button"} className={"w-full"} onClick={() => b(false)}>
              {<Translation.O id={"DPfwMq"} />}
            </ThemedButton>]}
        </div>}
    </DialogApi.f>;
}
