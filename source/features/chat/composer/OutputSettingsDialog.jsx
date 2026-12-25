import { Text } from "../../../shared/ui/Text.jsx";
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
  const [draftInstructions, setDraftInstructions] = useState(outputCustomInstructions);
  useEffect(() => {
    if (open) {
      setDraftInstructions(outputCustomInstructions);
    }
  }, [open, outputCustomInstructions]);
  const handleOpenChange = (open) => {
    if (!open) {
      setOutputCustomInstructions(draftInstructions.trim());
    }
    setOpen(open);
  };
  return (
    <AppDialog
      data-element-id="output-settings-dialog"
      open={open}
      setOpen={handleOpenChange}
      title={i18n._({
        id: "WKm6XW" /* Style & Instructions */,
      })}
      showCloseButton={false}
    >
      <Stack space="4" my="4">
        <Text as="div" scale="sm" tone="captionGray">
          <Trans
            id="Ns55mB"
            /* <0>How it works:</0> Everything you set here is added to the end of every message you send... */ components={{
              0: <b />,
            }}
          />
        </Text>
        <OutputFormatSettings outputFormat={outputFormat} setOutputFormat={setOutputFormat} />
        <OutputToneSettingContainer outputTone={outputTone} setOutputTone={setOutputTone} />
        <OutputWritingSettingContainer outputStyle={outputStyle} setOutputStyle={setOutputStyle} />
        <OutputLanguageSettings
          outputLanguage={outputLanguage}
          setOutputLanguage={setOutputLanguage}
        />
        <OutputCustomInstructionsSettingContainer
          outputCustomInstructions={draftInstructions}
          setOutputCustomInstructions={setDraftInstructions}
          maxLength={customInstructionsMaxLength}
        />
        <ClearOutputSettingsButton
          setOutputTone={setOutputTone}
          setOutputLanguage={setOutputLanguage}
          setOutputStyle={setOutputStyle}
          setOutputFormat={setOutputFormat}
          setOutputCustomInstructions={setDraftInstructions}
        />
        <ThemedButton
          data-element-id="output-settings-done-button"
          fullWidth
          onClick={() => handleOpenChange(false)}
        >
          <Trans id="DPfwMq" /* Done */ />
        </ThemedButton>
      </Stack>
    </AppDialog>
  );
}
