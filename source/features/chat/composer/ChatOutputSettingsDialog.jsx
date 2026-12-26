import { useComposerDraft, useComposerTools, useChatPanels } from "./context/composerContexts.ts";
import { composerActionButtonClasses } from "./composerActionButtonClasses.ts";
import { OutputSettingsDialog } from "./OutputSettingsDialog.jsx";

/** Format, tone, style and language of the answers in this chat. */
export function ChatOutputSettingsDialog() {
  const { messageCharacterLimit, hasCharacterLimit } = useComposerDraft();
  const {
    outputCustomInstructions,
    setOutputCustomInstructions,
    outputFormat,
    setOutputFormat,
    outputLanguage,
    setOutputLanguage,
    outputStyle,
    setOutputStyle,
    outputTone,
    setOutputTone,
  } = useComposerTools();
  const { dialogs } = useChatPanels();
  return (
    <OutputSettingsDialog
      open={dialogs.outputSettings.isOpen}
      setOpen={dialogs.outputSettings.setOpen}
      outputFormat={outputFormat}
      setOutputFormat={setOutputFormat}
      outputTone={outputTone}
      setOutputTone={setOutputTone}
      outputStyle={outputStyle}
      setOutputStyle={setOutputStyle}
      outputLanguage={outputLanguage}
      setOutputLanguage={setOutputLanguage}
      outputCustomInstructions={outputCustomInstructions}
      setOutputCustomInstructions={setOutputCustomInstructions}
      customInstructionsMaxLength={hasCharacterLimit ? messageCharacterLimit : undefined}
      actionButtonClassNames={composerActionButtonClasses}
    />
  );
}
