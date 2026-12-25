const isToolMessage = (message) =>
  message?.role === "tool" || message?.role === "function";
const isSystem = (message) =>
  message.role === "system" || message.type === "training-message";
const shouldCutMessage = (message) =>
  (message?.role === "assistant" &&
    (message.tool_calls?.length > 0 || !!message.function_call)) ||
  isToolMessage(message);
const getTextParts = (message) =>
  typeof message.content == "string"
    ? [
        {
          text: message.content,
        },
      ]
    : Array.isArray(message.content)
      ? message.content
          .map((item, index) => ({
            block: item,
            blockIndex: index,
          }))
          .filter(({ block }) => block?.type === "text")
          .map(({ block, blockIndex }) => ({
            text: String(block.text ?? ""),
            blockIndex,
          }))
      : [];
import "./ContextWindowTruncationParts/handleMessageSlots.jsx";
import { handleUnitMessagesUnitTokens } from "./ContextWindowTruncationParts/handleUnitMessagesUnitTokens.jsx";
const truncateUnitMessages = (truncationOptions) => {
  const { tokenBudget, countUnitTokens } = truncationOptions;
  const handleUnitMessagesUnitTokensResult = handleUnitMessagesUnitTokens({
    ...truncationOptions,
    keepsShortTexts: true,
  });
  const countUnitTokensResult = countUnitTokens(
    handleUnitMessagesUnitTokensResult,
  );
  if (countUnitTokensResult <= tokenBudget)
    return handleUnitMessagesUnitTokensResult;
  const handleUnitMessagesUnitTokensResult2 = handleUnitMessagesUnitTokens({
    ...truncationOptions,
    keepsShortTexts: false,
  });
  return countUnitTokens(handleUnitMessagesUnitTokensResult2) <
    countUnitTokensResult
    ? handleUnitMessagesUnitTokensResult2
    : handleUnitMessagesUnitTokensResult;
};
const isDigitCode = (charCode) => charCode >= 48 && charCode <= 57;
const isLetterCode = (charCode) =>
  (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);
const isBase64Code = (charCode) =>
  isDigitCode(charCode) ||
  isLetterCode(charCode) ||
  charCode === 43 ||
  charCode === 47 ||
  charCode === 61 ||
  charCode === 45 ||
  charCode === 95;
const CHAR_DIGIT = "digit";
const _ = "letter";
const CHAR_SYMBOL = "symbol";
const CHAR_SPACE = "space";
const CHAR_NEWLINE = "newline";
const TOKEN_PER_CHARACTER = "tokenPerCharacter";
const classifyCharCode = (charCode) =>
  isDigitCode(charCode)
    ? CHAR_DIGIT
    : isLetterCode(charCode)
      ? _
      : charCode === 10 || charCode === 13
        ? CHAR_NEWLINE
        : charCode <= 32
          ? CHAR_SPACE
          : charCode < 128
            ? CHAR_SYMBOL
            : (charCode >= 3584 && charCode <= 3711) ||
                (charCode >= 4352 && charCode <= 4607) ||
                (charCode >= 11904 && charCode <= 40959) ||
                (charCode >= 43360 && charCode <= 43391) ||
                (charCode >= 44032 && charCode <= 55215) ||
                (charCode >= 55296 && charCode <= 57343) ||
                (charCode >= 63744 && charCode <= 64255) ||
                (charCode >= 65072 && charCode <= 65103) ||
                (charCode >= 65280 && charCode <= 65519)
              ? TOKEN_PER_CHARACTER
              : "otherScript";
import { handleTextStart } from "./ContextWindowTruncationParts/handleTextStart.jsx";
const reserveContextHeadroom = (contextLengthOverride) => {
  const reservedTokens = Math.min(0.15 * contextLengthOverride, 2e3);
  return contextLengthOverride - reservedTokens;
};
const truncateMessagesToContext = ({
  messages,
  contextLimit = 0,
  allowedContextLength,
  dependencies: {
    getEstimatedTokens,
    getUncachedEstimatedTokens = getEstimatedTokens,
    getTextContent,
  },
} = {}) => {
  if (!messages || !messages.length)
    return {
      skipped: 0,
      contextMessages: [],
    };
  const set = new Set(messages);
  const countPartTokens = ({ text, isCutCandidate }) =>
    typeof text == "string" && text
      ? Math.max(
          (isCutCandidate ? getUncachedEstimatedTokens : getEstimatedTokens)(
            text,
          ),
          ((match) => {
            let number = 0;
            let start = 0;
            let end = -1;
            let hasDigit = false;
            let hasLetter = false;
            const closeRun = (index) => {
              const amount = index - end;
              if (amount >= 32 && hasDigit && hasLetter) {
                number += handleTextStart({
                  text: match,
                  start,
                  end,
                });
                number += amount / 1.4;
                start = index;
              }
              end = -1;
              hasDigit = false;
              hasLetter = false;
            };
            for (let index = 0; index < match.length; index++) {
              const charCode = match.charCodeAt(index);
              if (isBase64Code(charCode)) {
                if (end === -1) {
                  end = index;
                }
                hasDigit = hasDigit || isDigitCode(charCode);
                hasLetter = hasLetter || isLetterCode(charCode);
              } else if (end !== -1) {
                closeRun(index);
              }
            }
            if (end !== -1) {
              closeRun(match.length);
            }
            return Math.ceil(
              (number += handleTextStart({
                text: match,
                start,
                end: match.length,
              })),
            );
          })(text),
        )
      : 0;
  const weakMap = new WeakMap();
  const getWeak = (message) => {
    if (!weakMap.has(message)) {
      weakMap.set(
        message,
        countPartTokens({
          text: getTextContent(message.content),
          isCutCandidate: !set.has(message),
        }) +
          countPartTokens({
            text: [
              ...(message.tool_calls || []).map(
                (item) => item?.function?.arguments,
              ),
              message.function_call?.arguments,
            ]
              .filter((item) => typeof item == "string")
              .join("\n"),
            isCutCandidate: false,
          }),
      );
    }
    return weakMap.get(message);
  };
  const countUnitTokens = (messages) =>
    messages.reduce(
      (accumulator, message) => accumulator + getWeak(message),
      0,
    );
  const items = [];
  messages.forEach((message) => {
    const item = items[items.length - 1];
    if (isToolMessage(message) && item && shouldCutMessage(item.messages[0])) {
      item.messages.push(message);
    } else {
      items.push({
        messages: [message],
      });
    }
  });
  const list = items;
  const listEntry = list[list.length - 1];
  const lastUnitStart = messages.length - listEntry.messages.length;
  const findLastUserMessage = (endIndex) => {
    for (let index = endIndex - 1; index >= 0; index--) {
      if (messages[index].role === "user" && !isSystem(messages[index]))
        return messages[index];
    }
    return null;
  };
  let messages2 = listEntry.messages;
  let lastUserMessage = null;
  let isLastUnitTruncated = false;
  if (shouldCutMessage(listEntry.messages[0])) {
    const countUnitTokensResult = countUnitTokens(messages.filter(isSystem));
    const lastUserMessage2 = findLastUserMessage(lastUnitStart);
    lastUserMessage = lastUserMessage2;
    const callback10Result2 = countUnitTokens(messages2);
    const callback9Result = lastUserMessage2 ? getWeak(lastUserMessage2) : 0;
    if (
      countUnitTokensResult + callback9Result + callback10Result2 >
      allowedContextLength
    ) {
      if (lastUserMessage2) {
        const messages = truncateUnitMessages({
          unitMessages: messages2,
          tokenBudget: 0,
          shouldCutMessage,
          countUnitTokens,
        });
        const amount =
          allowedContextLength -
          countUnitTokensResult -
          countUnitTokens(messages);
        if (callback9Result > amount) {
          lastUserMessage = truncateUnitMessages({
            unitMessages: [lastUserMessage2],
            unitTokens: callback9Result,
            tokenBudget: amount,
            shouldCutMessage: () => true,
            countUnitTokens,
          })[0];
        }
      }
      messages2 = truncateUnitMessages({
        unitMessages: messages2,
        unitTokens: callback10Result2,
        tokenBudget:
          allowedContextLength -
          countUnitTokensResult -
          (lastUserMessage ? getWeak(lastUserMessage) : 0),
        shouldCutMessage,
        countUnitTokens,
      });
      isLastUnitTruncated = true;
    }
  }
  let contextMessages = [...messages2];
  let callback10Result = countUnitTokens(messages2);
  if (isLastUnitTruncated) {
    contextMessages = [
      ...messages.slice(0, lastUnitStart).filter(isSystem),
      ...messages2,
    ];
  }
  let unitStart = lastUnitStart;
  const lastUnitIndex = isLastUnitTruncated ? -1 : list.length - 2;
  for (let index = lastUnitIndex; index >= 0; index--) {
    const listEntry = list[index];
    unitStart -= listEntry.messages.length;
    if (
      (callback10Result += countUnitTokens(listEntry.messages)) >
      allowedContextLength
    ) {
      const amount = unitStart + listEntry.messages.length - 1;
      for (let systemIndex = amount; systemIndex >= 0; systemIndex--) {
        if (isSystem(messages[systemIndex])) {
          contextMessages.unshift(messages[systemIndex]);
        }
      }
      if (
        contextMessages[0].role === "assistant" ||
        isToolMessage(contextMessages[0])
      ) {
        const messages2Entry = messages2[0];
        for (
          ;
          contextMessages.length &&
          contextMessages[0] !== messages2Entry &&
          contextMessages[0]?.role !== "user";

        )
          contextMessages.shift();
      }
      break;
    }
    contextMessages.unshift(...listEntry.messages);
  }
  if (contextLimit > 0) {
    const length = contextMessages.filter(
      (contextMessage) => contextMessage.role === "system",
    ).length;
    const sliced = contextMessages.slice(length);
    let startIndex = Math.max(0, sliced.length - contextLimit);
    for (; startIndex > 0 && isToolMessage(sliced[startIndex]); ) startIndex--;
    contextMessages = [
      ...contextMessages.slice(0, length),
      ...sliced.slice(startIndex),
    ];
  }
  const getContextMessageIndex = () =>
    contextMessages.findIndex((contextMessage) => !isSystem(contextMessage));
  const messages2Entry = messages2[0];
  const contextMessage = contextMessages[getContextMessageIndex()];
  if (shouldCutMessage(contextMessage)) {
    const index = messages.indexOf(contextMessage);
    const lastUserMessage2 = findLastUserMessage(
      index === -1 ? lastUnitStart : index,
    );
    if (lastUserMessage2) {
      const getWeakResult = getWeak(lastUserMessage2);
      let countUnitTokensResult = countUnitTokens(contextMessages);
      const exceedsContextLength = () =>
        countUnitTokensResult + getWeakResult > allowedContextLength;
      const dropContextMessage = () => {
        const contextMessageIndex = getContextMessageIndex();
        let count = 1;
        for (; isToolMessage(contextMessages[contextMessageIndex + count]); )
          count++;
        const messages = contextMessages.splice(contextMessageIndex, count);
        countUnitTokensResult -= countUnitTokens(messages);
      };
      let hasDroppedMessage = false;
      let message = contextMessages[getContextMessageIndex()];
      for (; message !== messages2Entry; ) {
        const callback2Result =
          shouldCutMessage(message) && exceedsContextLength();
        const matches =
          hasDroppedMessage &&
          message?.role === "assistant" &&
          !shouldCutMessage(message);
        if (!callback2Result && !matches) break;
        dropContextMessage();
        hasDroppedMessage = true;
        message = contextMessages[getContextMessageIndex()];
      }
      if (message === messages2Entry && lastUserMessage) {
        contextMessages.splice(getContextMessageIndex(), 0, lastUserMessage);
      } else if (shouldCutMessage(message) && !exceedsContextLength()) {
        contextMessages.splice(getContextMessageIndex(), 0, lastUserMessage2);
      }
    }
  }
  return {
    skipped: Math.max(0, messages.length - contextMessages.length),
    contextMessages,
  };
};
const IGNORED_STREAM_LINES = [": OPENROUTER PROCESSING"];
const ContextWindowTruncation = (props, json, onDelta, onStreamError) => {
  let parsedJson;
  if (json.trim()) {
    try {
      if (IGNORED_STREAM_LINES.includes(json.trim())) return;
      parsedJson = JSON.parse(json);
      if (parsedJson.error) {
        let text = "";
        text =
          parsedJson.error.type === "server_error"
            ? "OpenAI is currently experiencing a server error. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              parsedJson.error.message
            : `Sorry, the provider of this model has rejected your request (Message: ${parsedJson.error.message || "(Unknown)"}). Please try again or contact support.`;
        onStreamError(Error(text));
        return;
      }
      const usage = parsedJson?.usage;
      if (usage) {
        for (const key in usage) {
          props.usage = props.usage || {};
          props.usage[key] = parsedJson.usage[key];
        }
      }
      if (parsedJson?.citations) {
        props.citations = parsedJson?.citations;
      }
      if (!parsedJson.choices || !parsedJson.choices.length) return;
      const delta = parsedJson?.choices?.[0]?.delta;
      if (!(typeof delta.reasoning != "string" || delta.reasoning_content)) {
        delta.reasoning_content = delta.reasoning;
        delete delta.reasoning;
      }
      if (delta?.annotations) {
        props.citations = [...(props.citations || []), ...delta.annotations];
        delete delta.annotations;
      }
      if (Array.isArray(delta.images)) {
        props.images = props.images || [];
        const items = [];
        for (const image of delta.images) {
          const url = image?.image_url?.url;
          if (
            !(
              image &&
              !("index" in image) &&
              typeof url == "string" &&
              url.startsWith("data:")
            )
          ) {
            items.push(image);
            continue;
          }
          if (!props.images.some((image) => image?.image_url?.url === url)) {
            props.images.push(image);
          }
        }
        if (items.length) {
          delta.images = items;
        } else {
          delete delta.images;
        }
      }
      for (const key in ("reasoning_content" in delta &&
        delta.reasoning_content === null &&
        (delta.content === "<think>"
          ? ((props.reasoning_tag_convert_start = Date.now()),
            (delta.content = ""))
          : delta.content === "</think>"
            ? ((props.reasoning_tag_convert_finish = Date.now()),
              (delta.content = ""))
            : props.reasoning_tag_convert_start &&
              !props.reasoning_tag_convert_finish &&
              ((delta.reasoning_content = delta.content),
              (delta.content = ""))),
      delta.content &&
        typeof delta.content == "string" &&
        (delta.content === "<think>\n" || delta.content === "<think>"
          ? ((props.thinking_tag_start = Date.now()), (delta.content = ""))
          : /^\n*<\/think>\n*$/.test(delta.content)
            ? ((props.thinking_tag_finish = Date.now()), (delta.content = ""))
            : props.thinking_tag_start &&
              !props.thinking_tag_finish &&
              ((delta.reasoning_content = delta.content),
              (delta.content = ""))),
      delta.reasoning_content &&
        !props._reasoning_start &&
        (props._reasoning_start = Date.now()),
      (delta.content || delta.tool_calls) &&
        props.reasoning_content &&
        !props._reasoning_finish &&
        (props._reasoning_finish = Date.now()),
      delta))
        !(function o({
          target,
          key,
          value: deltaValue,
          ignoreKeysIfExist = [],
        }) {
          if (
            (!ignoreKeysIfExist.includes(key) || !target[key]) &&
            deltaValue !== null
          ) {
            if (typeof deltaValue == "string") {
              if (key === "content" && Array.isArray(target.content)) {
                let lastTextPart = target.content.findLast(
                  (item) => item.type === "text",
                );
                if (!lastTextPart) {
                  lastTextPart = {
                    type: "text",
                    text: "",
                  };
                  target.content.push(lastTextPart);
                }
                lastTextPart.text =
                  (lastTextPart.text || "") + (deltaValue || "");
              } else target[key] = (target[key] || "") + (deltaValue || "");
            } else if (Array.isArray(deltaValue)) {
              for (const key3 in ((target[key] = target[key] || []),
              deltaValue)) {
                const deltaEntry = deltaValue[key3];
                let index = deltaEntry.index;
                for (
                  (typeof deltaEntry == "object" && ("index" in deltaEntry)) ||
                  (console.warn(
                    'Property "index" is missing in array item',
                    deltaEntry,
                  ),
                  (index = Number(key3)));
                  deltaEntry?.type &&
                  target[key][index]?.type &&
                  target[key][index].type !== deltaEntry.type;

                )
                  index += 1;
                o({
                  target: target[key],
                  key: index,
                  value: deltaEntry,
                  ignoreKeysIfExist,
                });
              }
            } else if (typeof deltaValue == "object") {
              for (const key3 in ((target[key] = target[key] || {}),
              deltaValue))
                o({
                  target: target[key],
                  key: key3,
                  value: deltaValue[key3],
                  ignoreKeysIfExist,
                });
            } else target[key] = deltaValue;
          }
        })({
          target: props,
          key,
          value: delta[key],
          ignoreKeysIfExist: ["role", "id", "type", "format", "name"],
        });
      if (onDelta) {
        if (props?.tool_calls?.length === 0 && props.content) {
          delete props.tool_calls;
        }
        onDelta(props);
      }
      return (
        parsedJson.choices[0]?.finish_reason || parsedJson.choices[0]?.finish
      );
    } catch (error) {
      console.error("stream error", error);
    }
  }
};
function mergeAdjacentTextParts(
  content,
  separator = `

`,
) {
  if (!content || !Array.isArray(content)) return content;
  const items = [];
  let target = null;
  for (const item of content) {
    if (item.type === "text") {
      if (target) {
        const text = target.text;
        const itemText = item.text;
        Object.assign(target, item);
        if (typeof itemText == "string" && itemText.trim() !== "") {
          target.text = text + separator + itemText;
        } else {
          target.text = text;
        }
      } else {
        target = item;
        items.push(target);
      }
    } else {
      target = null;
      items.push(item);
    }
  }
  return items;
}
function joinTextParts(filtered, separator = "\n\n") {
  if (!filtered || !Array.isArray(filtered)) return filtered;
  const index = filtered.findIndex((item) => item.type === "text");
  const joined = filtered
    .filter((item) => item.type === "text")
    .filter((item) => typeof item.text == "string" && item.text.trim() !== "")
    .map((item) => item.text)
    .join(separator);
  const items = [...filtered.filter((item) => item.type !== "text")];
  if (index >= 0 && joined) {
    items.splice(index, 0, {
      type: "text",
      text: joined,
    });
  }
  return items;
}
export {
  getTextParts,
  isToolMessage,
  CHAR_SYMBOL,
  CHAR_DIGIT,
  _,
  CHAR_SPACE,
  CHAR_NEWLINE,
  TOKEN_PER_CHARACTER,
  classifyCharCode,
};
export { truncateMessagesToContext, reserveContextHeadroom };
export { ContextWindowTruncation };
export { mergeAdjacentTextParts, joinTextParts };
