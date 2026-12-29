const separator = "\n\n";

/** Replaces the selection with the prompt, keeping it apart from the text around it. */
function insertPromptIntoDraft({
  draft,
  prompt,
  selectionStart,
  selectionEnd,
}: {
  draft: any;
  prompt: string;
  selectionStart: number;
  selectionEnd: number;
}) {
  const draftText = draft || "";
  const promptText = prompt || "";
  const trimmedDraft = draftText.trim();
  if (!trimmedDraft || trimmedDraft === "/") {
    return { content: promptText, promptStart: 0, promptEnd: promptText.length };
  }
  const isValidOffset = (offset: number) =>
    Number.isInteger(offset) && offset >= 0 && offset <= draftText.length;
  const start = isValidOffset(selectionStart) ? selectionStart : draftText.length;
  const end = isValidOffset(selectionEnd) && selectionEnd >= start ? selectionEnd : start;
  const textBefore = draftText.slice(0, start);
  const textAfter = draftText.slice(end);
  const leadingGap = textBefore && !/\s$/.test(textBefore) ? separator : "";
  const trailingGap = textAfter && !/^\s/.test(textAfter) ? separator : "";
  const promptStart = textBefore.length + leadingGap.length;
  return {
    content: textBefore + leadingGap + promptText + trailingGap + textAfter,
    promptStart,
    promptEnd: promptStart + promptText.length,
  };
}

export function insertPrompt(
  {
    focusTextInput,
    selectNextPlaceholder,
    content: draft,
    handleMessageContentUpdate,
    textInputRef,
  }: {
    focusTextInput: (forceFocus?: boolean | undefined) => void;
    selectNextPlaceholder: (value: { promptRange: { start: any; end: any } }) => boolean;
    content: boolean;
    handleMessageContentUpdate: (content: string | ((previousContent: any) => any) | null | undefined) => void;
    textInputRef: { current: any };
  },
  selectedPrompt: Record<string, any>,
) {
  const { content, promptStart, promptEnd } = insertPromptIntoDraft({
    draft,
    prompt: selectedPrompt.prompt,
    selectionStart: textInputRef.current?.selectionStart,
    selectionEnd: textInputRef.current?.selectionEnd,
  });
  handleMessageContentUpdate(content);
  setTimeout(() => {
    focusTextInput(true);
    if (
      !selectNextPlaceholder({
        promptRange: {
          start: promptStart,
          end: promptEnd,
        },
      })
    ) {
      textInputRef.current?.setSelectionRange(promptEnd, promptEnd);
    }
  }, 600);
}
