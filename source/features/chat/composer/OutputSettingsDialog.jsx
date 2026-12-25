import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { useEffect, useState } from "react";
import { ClearOutputSettingsButton } from "./ClearOutputSettingsButton.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { OutputFormatSettings } from "./OutputFormatSettings.jsx";
import { OutputToneSettingContainer } from "./OutputToneSettingContainer.jsx";
import { OutputWritingSettingContainer } from "./OutputWritingSettingContainer.jsx";
import { OutputLanguageSettings } from "./OutputLanguageSettings.jsx";
import { OutputCustomInstructionsSettingContainer } from "./OutputCustomInstructionsSettingContainer.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { GraySmallNote } from "../../../shared/ui/common/GraySmallNote.jsx";

export function OutputSettingsDialog({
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
  const [outputCustomInstructions2, setOutputCustomInstructions2] = useState(
    outputCustomInstructions,
  );
  useEffect(() => {
    if (open) {
      setOutputCustomInstructions2(outputCustomInstructions);
    }
  }, [open, outputCustomInstructions]);
  const setOpen2 = (open) => {
    if (!open) {
      setOutputCustomInstructions(outputCustomInstructions2.trim());
    }
    setOpen(open);
  };
  return (
    <AppDialog
      data-element-id="output-settings-dialog"
      open={open}
      setOpen={setOpen2}
      title={i18n._({
        id: "WKm6XW" /* Style & Instructions */,
      })}
      showCloseButton={false}
    >
      <Stack space="4" my="4">
        <GraySmallNote>
          <Trans
            id="Ns55mB"
            /* <0>How it works:</0> Everything you set here is added to the end of every message you send... */ components={{
              0: <b />,
            }}
          />
        </GraySmallNote>
        <OutputFormatSettings
          outputFormat={outputFormat}
          setOutputFormat={setOutputFormat}
        />
        <OutputToneSettingContainer
          outputTone={outputTone}
          setOutputTone={setOutputTone}
        />
        <OutputWritingSettingContainer
          outputStyle={outputStyle}
          setOutputStyle={setOutputStyle}
        />
        <OutputLanguageSettings
          outputLanguage={outputLanguage}
          setOutputLanguage={setOutputLanguage}
        />
        <OutputCustomInstructionsSettingContainer
          outputCustomInstructions={outputCustomInstructions2}
          setOutputCustomInstructions={setOutputCustomInstructions2}
          maxLength={customInstructionsMaxLength}
        />
        <ClearOutputSettingsButton
          setOutputTone={setOutputTone}
          setOutputLanguage={setOutputLanguage}
          setOutputStyle={setOutputStyle}
          setOutputFormat={setOutputFormat}
          setOutputCustomInstructions={setOutputCustomInstructions2}
        />
        <ThemedButton
          data-element-id="output-settings-done-button"
          fullWidth
          onClick={() => setOpen2(false)}
        >
          <Trans id="DPfwMq" /* Done */ />
        </ThemedButton>
      </Stack>
    </AppDialog>
  );
}
