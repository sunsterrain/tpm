function insertPromptIntoDraft({
  draft,
  prompt,
  selectionStart,
  selectionEnd,
}) {
  const draft2 = draft || "";
  const list = prompt || "";
  const matches = draft2.trim() === "/";
  if (!draft2.trim() || matches)
    return {
      content: list,
      promptStart: 0,
      promptEnd: list.length,
    };
  const length = draft2.length;
  const isValidOffset = (selectionStart) =>
    Number.isInteger(selectionStart) &&
    selectionStart >= 0 &&
    selectionStart <= length;
  const selectionStart2 = isValidOffset(selectionStart)
    ? selectionStart
    : length;
  const selectionEnd2 =
    isValidOffset(selectionEnd) && selectionEnd >= selectionStart2
      ? selectionEnd
      : selectionStart2;
  const sliced = draft2.slice(0, selectionStart2);
  const sliced2 = draft2.slice(selectionEnd2);
  const leadingGap = sliced && !/\s$/.test(sliced) ? "\n\n" : "";
  const trailingGap = sliced2 && !/^\s/.test(sliced2) ? "\n\n" : "";
  const promptStart = sliced.length + leadingGap.length;
  const promptEnd = promptStart + list.length;
  return {
    content: sliced + leadingGap + list + trailingGap + sliced2,
    promptStart,
    promptEnd,
  };
}

export function getPromptSearchRange(
  {
    focusTextInput,
    selectNextPlaceholder,
    content: draft,
    handleMessageContentUpdate,
    textInputRef,
  },
  character,
) {
  const { content, promptStart, promptEnd } = insertPromptIntoDraft({
    draft,
    prompt: character.prompt,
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
