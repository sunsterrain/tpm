import type { Composer } from "../composerTypes.ts";
import type { Attachment } from "../../../../shared/types";
import { insertPrompt } from "../actions/insertPrompt.ts";
import { findNextPlaceholder } from "../nextPlaceholder.ts";

/** Puts prompts and attachments into the draft. */
export function useDraftInsertions(composer: Composer) {
  const { focusTextInput, textInputRef } = composer.composerInput;
  const { draftAttachments, setDraftAttachments } = composer.composerState;
  const { handleMessageContentUpdate } = composer.draftActions;

  const selectNextPlaceholder = ({
    promptRange,
  }: { promptRange?: { start: number; end: any } } = {}) => {
    const textInput = textInputRef.current;
    const draftText = textInput?.value || "";
    const { start, end } = promptRange || {
      start: (textInput?.selectionStart || 0) + 1,
      end: draftText.length,
    };
    const placeholder = findNextPlaceholder(draftText, start, end);
    if (!placeholder) return false;
    textInput!.setSelectionRange(placeholder.start, placeholder.end, "forward");
    return true;
  };
  const selectPrompt = (prompt: Record<string, any>) =>
    insertPrompt(
      {
        focusTextInput,
        selectNextPlaceholder,
        content: composer.content,
        handleMessageContentUpdate,
        textInputRef,
      },
      prompt,
    );
  const addDraftAttachments = (attachments: Attachment[]) => {
    setDraftAttachments([...draftAttachments, ...attachments]);
    focusTextInput();
  };

  return { addDraftAttachments, selectNextPlaceholder, selectPrompt };
}
