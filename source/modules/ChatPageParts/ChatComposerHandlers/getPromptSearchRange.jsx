export function getPromptSearchRange(
  {
    focusTextInput,
    callback43,
    content,
    handleMessageContentUpdate,
    textInputRef,
  },
  character,
) {
  const {
    content: content2,
    promptStart,
    promptEnd,
  } = (function ({ draft, prompt, selectionStart, selectionEnd }) {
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
    const callback6 = (selectionStart) =>
      Number.isInteger(selectionStart) &&
      selectionStart >= 0 &&
      selectionStart <= length;
    const selectionStart2 = callback6(selectionStart) ? selectionStart : length;
    const selectionEnd2 =
      callback6(selectionEnd) && selectionEnd >= selectionStart2
        ? selectionEnd
        : selectionStart2;
    const sliced = draft2.slice(0, selectionStart2);
    const sliced2 = draft2.slice(selectionEnd2);
    const list2 = sliced && !/\s$/.test(sliced) ? "\n\n" : "";
    const text7 = sliced2 && !/^\s/.test(sliced2) ? "\n\n" : "";
    const amount = sliced.length + list2.length;
    const promptEnd = amount + list.length;
    return {
      content: sliced + list2 + list + text7 + sliced2,
      promptStart: amount,
      promptEnd,
    };
  })({
    draft: content,
    prompt: character.prompt,
    selectionStart: textInputRef.current?.selectionStart,
    selectionEnd: textInputRef.current?.selectionEnd,
  });
  handleMessageContentUpdate(content2);
  setTimeout(() => {
    focusTextInput(true);
    if (
      !callback43({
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
