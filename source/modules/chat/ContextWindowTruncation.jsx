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
const callback3 = (value) => {
  const { tokenBudget, countUnitTokens } = value;
  const handleUnitMessagesUnitTokensResult = handleUnitMessagesUnitTokens({
    ...value,
    keepsShortTexts: true,
  });
  const countUnitTokensResult = countUnitTokens(
    handleUnitMessagesUnitTokensResult,
  );
  if (countUnitTokensResult <= tokenBudget)
    return handleUnitMessagesUnitTokensResult;
  const handleUnitMessagesUnitTokensResult2 = handleUnitMessagesUnitTokens({
    ...value,
    keepsShortTexts: false,
  });
  return countUnitTokens(handleUnitMessagesUnitTokensResult2) <
    countUnitTokensResult
    ? handleUnitMessagesUnitTokensResult2
    : handleUnitMessagesUnitTokensResult;
};
const isDigitCode = (value) => value >= 48 && value <= 57;
const isLetterCode = (value) =>
  (value >= 65 && value <= 90) || (value >= 97 && value <= 122);
const isBase64Code = (value) =>
  isDigitCode(value) ||
  isLetterCode(value) ||
  value === 43 ||
  value === 47 ||
  value === 61 ||
  value === 45 ||
  value === 95;
const CHAR_DIGIT = "digit";
const _ = "letter";
const CHAR_SYMBOL = "symbol";
const CHAR_SPACE = "space";
const CHAR_NEWLINE = "newline";
const TOKEN_PER_CHARACTER = "tokenPerCharacter";
const classifyCharCode = (value) =>
  isDigitCode(value)
    ? CHAR_DIGIT
    : isLetterCode(value)
      ? _
      : value === 10 || value === 13
        ? CHAR_NEWLINE
        : value <= 32
          ? CHAR_SPACE
          : value < 128
            ? CHAR_SYMBOL
            : (value >= 3584 && value <= 3711) ||
                (value >= 4352 && value <= 4607) ||
                (value >= 11904 && value <= 40959) ||
                (value >= 43360 && value <= 43391) ||
                (value >= 44032 && value <= 55215) ||
                (value >= 55296 && value <= 57343) ||
                (value >= 63744 && value <= 64255) ||
                (value >= 65072 && value <= 65103) ||
                (value >= 65280 && value <= 65519)
              ? TOKEN_PER_CHARACTER
              : "otherScript";
import { handleTextStart } from "./ContextWindowTruncationParts/handleTextStart.jsx";
const reserveContextHeadroom = (contextLengthOverride) => {
  const value2 = Math.min(0.15 * contextLengthOverride, 2e3);
  return contextLengthOverride - value2;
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
  const callback7 = ({ text, isCutCandidate }) =>
    typeof text == "string" && text
      ? Math.max(
          (isCutCandidate ? getUncachedEstimatedTokens : getEstimatedTokens)(
            text,
          ),
          ((match) => {
            let number = 0;
            let start = 0;
            let end = -1;
            let flag = false;
            let hasLetter = false;
            const callback8 = (index) => {
              const amount = index - end;
              if (amount >= 32 && flag && hasLetter) {
                number += handleTextStart({
                  text: match,
                  start,
                  end,
                });
                number += amount / 1.4;
                start = index;
              }
              end = -1;
              flag = false;
              hasLetter = false;
            };
            for (let index = 0; index < match.length; index++) {
              const value2 = match.charCodeAt(index);
              if (isBase64Code(value2)) {
                if (end === -1) {
                  end = index;
                }
                flag = flag || isDigitCode(value2);
                hasLetter = hasLetter || isLetterCode(value2);
              } else if (end !== -1) {
                callback8(index);
              }
            }
            if (end !== -1) {
              callback8(match.length);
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
        callback7({
          text: getTextContent(message.content),
          isCutCandidate: !set.has(message),
        }) +
          callback7({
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
  const amount2 = messages.length - listEntry.messages.length;
  const findLastUserMessage = (value) => {
    for (let index = value - 1; index >= 0; index--) {
      if (messages[index].role === "user" && !isSystem(messages[index]))
        return messages[index];
    }
    return null;
  };
  let messages2 = listEntry.messages;
  let lastUserMessage = null;
  let flag3 = false;
  if (shouldCutMessage(listEntry.messages[0])) {
    const callback10Result = countUnitTokens(messages.filter(isSystem));
    const lastUserMessage2 = findLastUserMessage(amount2);
    lastUserMessage = lastUserMessage2;
    const callback10Result2 = countUnitTokens(messages2);
    const callback9Result = lastUserMessage2 ? getWeak(lastUserMessage2) : 0;
    if (
      callback10Result + callback9Result + callback10Result2 >
      allowedContextLength
    ) {
      if (lastUserMessage2) {
        const messages = callback3({
          unitMessages: messages2,
          tokenBudget: 0,
          shouldCutMessage,
          countUnitTokens,
        });
        const amount =
          allowedContextLength - callback10Result - countUnitTokens(messages);
        if (callback9Result > amount) {
          lastUserMessage = callback3({
            unitMessages: [lastUserMessage2],
            unitTokens: callback9Result,
            tokenBudget: amount,
            shouldCutMessage: () => true,
            countUnitTokens,
          })[0];
        }
      }
      messages2 = callback3({
        unitMessages: messages2,
        unitTokens: callback10Result2,
        tokenBudget:
          allowedContextLength -
          callback10Result -
          (lastUserMessage ? getWeak(lastUserMessage) : 0),
        shouldCutMessage,
        countUnitTokens,
      });
      flag3 = true;
    }
  }
  let contextMessages = [...messages2];
  let callback10Result = countUnitTokens(messages2);
  if (flag3) {
    contextMessages = [
      ...messages.slice(0, amount2).filter(isSystem),
      ...messages2,
    ];
  }
  let value4 = amount2;
  const amount3 = flag3 ? -1 : list.length - 2;
  for (let index = amount3; index >= 0; index--) {
    const listEntry = list[index];
    value4 -= listEntry.messages.length;
    if (
      (callback10Result += countUnitTokens(listEntry.messages)) >
      allowedContextLength
    ) {
      const amount = value4 + listEntry.messages.length - 1;
      for (let index2 = amount; index2 >= 0; index2--) {
        if (isSystem(messages[index2])) {
          contextMessages.unshift(messages[index2]);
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
    let value = Math.max(0, sliced.length - contextLimit);
    for (; value > 0 && isToolMessage(sliced[value]); ) value--;
    contextMessages = [
      ...contextMessages.slice(0, length),
      ...sliced.slice(value),
    ];
  }
  const getContextMessageIndex = () =>
    contextMessages.findIndex((contextMessage) => !isSystem(contextMessage));
  const messages2Entry = messages2[0];
  const contextMessage = contextMessages[getContextMessageIndex()];
  if (shouldCutMessage(contextMessage)) {
    const index = messages.indexOf(contextMessage);
    const lastUserMessage2 = findLastUserMessage(
      index === -1 ? amount2 : index,
    );
    if (lastUserMessage2) {
      const callback9Result = getWeak(lastUserMessage2);
      let callback10Result = countUnitTokens(contextMessages);
      const callback8 = () =>
        callback10Result + callback9Result > allowedContextLength;
      const callback13 = () => {
        const callback12Result = getContextMessageIndex();
        let count = 1;
        for (; isToolMessage(contextMessages[callback12Result + count]); )
          count++;
        const messages = contextMessages.splice(callback12Result, count);
        callback10Result -= countUnitTokens(messages);
      };
      let flag = false;
      let message = contextMessages[getContextMessageIndex()];
      for (; message !== messages2Entry; ) {
        const callback2Result = shouldCutMessage(message) && callback8();
        const matches =
          flag && message?.role === "assistant" && !shouldCutMessage(message);
        if (!callback2Result && !matches) break;
        callback13();
        flag = true;
        message = contextMessages[getContextMessageIndex()];
      }
      if (message === messages2Entry && lastUserMessage) {
        contextMessages.splice(getContextMessageIndex(), 0, lastUserMessage);
      } else if (shouldCutMessage(message) && !callback8()) {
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
const ContextWindowTruncation = (props, json, callback7, onStreamError) => {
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
        !(function o({ target, key, value, ignoreKeysIfExist = [] }) {
          if (
            (!ignoreKeysIfExist.includes(key) || !target[key]) &&
            value !== null
          ) {
            if (typeof value == "string") {
              if (key === "content" && Array.isArray(target.content)) {
                let value3 = target.content.findLast(
                  (item) => item.type === "text",
                );
                if (!value3) {
                  value3 = {
                    type: "text",
                    text: "",
                  };
                  target.content.push(value3);
                }
                value3.text = (value3.text || "") + (value || "");
              } else target[key] = (target[key] || "") + (value || "");
            } else if (Array.isArray(value)) {
              for (const key3 in ((target[key] = target[key] || []), value)) {
                const object = value[key3];
                let index = object.index;
                for (
                  (typeof object == "object" && ("index" in object)) ||
                  (console.warn(
                    'Property "index" is missing in array item',
                    object,
                  ),
                  (index = Number(key3)));
                  object?.type &&
                  target[key][index]?.type &&
                  target[key][index].type !== object.type;

                )
                  index += 1;
                o({
                  target: target[key],
                  key: index,
                  value: object,
                  ignoreKeysIfExist,
                });
              }
            } else if (typeof value == "object") {
              for (const key3 in ((target[key] = target[key] || {}), value))
                o({
                  target: target[key],
                  key: key3,
                  value: value[key3],
                  ignoreKeysIfExist,
                });
            } else target[key] = value;
          }
        })({
          target: props,
          key,
          value: delta[key],
          ignoreKeysIfExist: ["role", "id", "type", "format", "name"],
        });
      if (callback7) {
        if (props?.tool_calls?.length === 0 && props.content) {
          delete props.tool_calls;
        }
        callback7(props);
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
  value2 = `

`,
) {
  if (!content || !Array.isArray(content)) return content;
  const items = [];
  let target = null;
  for (const item of content) {
    if (item.type === "text") {
      if (target) {
        const text = target.text;
        const text2 = item.text;
        Object.assign(target, item);
        if (typeof text2 == "string" && text2.trim() !== "") {
          target.text = text + value2 + text2;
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
function joinTextParts(filtered, value2 = "\n\n") {
  if (!filtered || !Array.isArray(filtered)) return filtered;
  const index = filtered.findIndex((item) => item.type === "text");
  const joined = filtered
    .filter((item) => item.type === "text")
    .filter((item) => typeof item.text == "string" && item.text.trim() !== "")
    .map((item) => item.text)
    .join(value2);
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
