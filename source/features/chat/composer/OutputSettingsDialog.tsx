import type { Dispatch, SetStateAction } from "react";
import { Text } from "../../../shared/ui/Text.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { useEffect, useState } from "react";
import { ClearOutputSettingsButton } from "./ClearOutputSettingsButton.tsx";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { OutputFormatSettings } from "./OutputFormatSettings.tsx";
import { OutputToneSettingContainer } from "./OutputToneSettingContainer.tsx";
import { OutputWritingSettingContainer } from "./OutputWritingSettingContainer.tsx";
import { OutputLanguageSettings } from "./OutputLanguageSettings.tsx";
import { OutputCustomInstructionsSettingContainer } from "./OutputCustomInstructionsSettingContainer.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ToolCall } from "../../../shared/types";

interface OutputSettingsDialogProps {
  open: boolean | ToolCall;
  setOpen: (open: boolean) => void;
  outputFormat: string | number | string[];
  setOutputFormat: (value: string) => void;
  outputTone: string | number | string[];
  setOutputTone: (value: string) => void;
  outputStyle: string | number | string[];
  setOutputStyle: (value: string) => void;
  outputLanguage: string | number | string[];
  setOutputLanguage: (value: string) => void;
  outputCustomInstructions: string;
  setOutputCustomInstructions: Dispatch<SetStateAction<string>>;
  customInstructionsMaxLength: number | undefined;
}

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
}: OutputSettingsDialogProps) {
  const [draftInstructions, setDraftInstructions] = useState(outputCustomInstructions);
  useEffect(() => {
    if (open) {
      setDraftInstructions(outputCustomInstructions);
    }
  }, [open, outputCustomInstructions]);
  const handleOpenChange = (open: boolean) => {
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
