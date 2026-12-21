export function chatComposerHandler4(
  { callback17, callback43, content, handleMessageContentUpdate, ref6 },
  value6,
) {
  let {
    content: content2,
    promptStart,
    promptEnd,
  } = (function ({ draft, prompt, selectionStart, selectionEnd }) {
    let text5 = draft || "",
      list = prompt || "",
      matches10 = "/" === text5.trim();
    if (!text5.trim() || matches10)
      return {
        content: list,
        promptStart: 0,
        promptEnd: list.length,
      };
    let length = text5.length,
      callback6 = (value14) =>
        Number.isInteger(value14) && value14 >= 0 && value14 <= length,
      value15 = callback6(selectionStart) ? selectionStart : length,
      value16 =
        callback6(selectionEnd) && selectionEnd >= value15
          ? selectionEnd
          : value15,
      sliced = text5.slice(0, value15),
      sliced2 = text5.slice(value16),
      list2 = sliced && !/\s$/.test(sliced) ? "\n\n" : "",
      text7 = sliced2 && !/^\s/.test(sliced2) ? "\n\n" : "",
      amount = sliced.length + list2.length,
      amount2 = amount + list.length;
    return {
      content: sliced + list2 + list + text7 + sliced2,
      promptStart: amount,
      promptEnd: amount2,
    };
  })({
    draft: content,
    prompt: value6.prompt,
    selectionStart: ref6.current?.selectionStart,
    selectionEnd: ref6.current?.selectionEnd,
  });
  handleMessageContentUpdate(content2);
  setTimeout(() => {
    callback17(true);
    callback43({
      promptRange: {
        start: promptStart,
        end: promptEnd,
      },
    }) || ref6.current?.setSelectionRange(promptEnd, promptEnd);
  }, 600);
}
