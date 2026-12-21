let isToolMessage = (value) =>
  value?.role === "tool" || value?.role === "function";
let callback = (value) =>
  "system" === value.role || "training-message" === value.type;
let callback2 = (value) =>
  (value?.role === "assistant" &&
    (value.tool_calls?.length > 0 || !!value.function_call)) ||
  isToolMessage(value);
let getTextParts = (value) =>
  "string" == typeof value.content
    ? [
        {
          text: value.content,
        },
      ]
    : Array.isArray(value.content)
      ? value.content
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
let callback3 = (value) => {
  let { tokenBudget, countUnitTokens } = value,
    handleUnitMessagesUnitTokensResult = handleUnitMessagesUnitTokens({
      ...value,
      keepsShortTexts: true,
    }),
    countUnitTokensResult = countUnitTokens(handleUnitMessagesUnitTokensResult);
  if (countUnitTokensResult <= tokenBudget)
    return handleUnitMessagesUnitTokensResult;
  let handleUnitMessagesUnitTokensResult2 = handleUnitMessagesUnitTokens({
    ...value,
    keepsShortTexts: false,
  });
  return countUnitTokens(handleUnitMessagesUnitTokensResult2) <
    countUnitTokensResult
    ? handleUnitMessagesUnitTokensResult2
    : handleUnitMessagesUnitTokensResult;
};
let callback4 = (value) => value >= 48 && value <= 57;
let callback5 = (value) =>
  (value >= 65 && value <= 90) || (value >= 97 && value <= 122);
let callback6 = (value) =>
  callback4(value) ||
  callback5(value) ||
  43 === value ||
  47 === value ||
  61 === value ||
  45 === value ||
  95 === value;
let CHAR_DIGIT = "digit";
let _ = "letter";
let CHAR_SYMBOL = "symbol";
let CHAR_SPACE = "space";
let CHAR_NEWLINE = "newline";
let TOKEN_PER_CHARACTER = "tokenPerCharacter";
let classifyCharCode = (value) =>
  callback4(value)
    ? CHAR_DIGIT
    : callback5(value)
      ? _
      : 10 === value || 13 === value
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
const reserveContextHeadroom = (value) => {
  let value2 = Math.min(0.15 * value, 2e3);
  return value - value2;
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
  let items;
  if (!messages || !messages.length)
    return {
      skipped: 0,
      contextMessages: [],
    };
  let set = new Set(messages),
    callback7 = ({ text, isCutCandidate }) =>
      "string" == typeof text && text
        ? Math.max(
            (isCutCandidate ? getUncachedEstimatedTokens : getEstimatedTokens)(
              text,
            ),
            ((text2) => {
              let number = 0,
                number2 = 0,
                value = -1,
                flag = false,
                flag2 = false,
                callback8 = (value2) => {
                  let amount = value2 - value;
                  if (amount >= 32 && flag && flag2) {
                    number += handleTextStart({
                      text: text2,
                      start: number2,
                      end: value,
                    });
                    number += amount / 1.4;
                    number2 = value2;
                  }
                  value = -1;
                  flag = false;
                  flag2 = false;
                };
              for (let index = 0; index < text2.length; index++) {
                let value2 = text2.charCodeAt(index);
                if (callback6(value2)) {
                  -1 === value && (value = index);
                  flag = flag || callback4(value2);
                  flag2 = flag2 || callback5(value2);
                } else -1 !== value && callback8(index);
              }
              -1 !== value && callback8(text2.length);
              return Math.ceil(
                (number += handleTextStart({
                  text: text2,
                  start: number2,
                  end: text2.length,
                })),
              );
            })(text),
          )
        : 0,
    weakMap = new WeakMap(),
    callback9 = (value) => {
      weakMap.has(value) ||
        weakMap.set(
          value,
          callback7({
            text: getTextContent(value.content),
            isCutCandidate: !set.has(value),
          }) +
            callback7({
              text: [
                ...(value.tool_calls || []).map(
                  (item) => item?.function?.arguments,
                ),
                value.function_call?.arguments,
              ]
                .filter((item) => "string" == typeof item)
                .join("\n"),
              isCutCandidate: false,
            }),
        );
      return weakMap.get(value);
    },
    callback10 = (items2) =>
      items2.reduce((accumulator, item) => accumulator + callback9(item), 0),
    list =
      ((items = []),
      messages.forEach((message) => {
        let item = items[items.length - 1];
        isToolMessage(message) && item && callback2(item.messages[0])
          ? item.messages.push(message)
          : items.push({
              messages: [message],
            });
      }),
      items),
    listEntry = list[list.length - 1],
    amount2 = messages.length - listEntry.messages.length,
    callback11 = (value) => {
      for (let index = value - 1; index >= 0; index--)
        if ("user" === messages[index].role && !callback(messages[index]))
          return messages[index];
      return null;
    },
    messages2 = listEntry.messages,
    value3 = null,
    flag3 = false;
  if (callback2(listEntry.messages[0])) {
    let callback10Result = callback10(messages.filter(callback)),
      value = callback11(amount2);
    value3 = value;
    let callback10Result2 = callback10(messages2),
      callback9Result = value ? callback9(value) : 0;
    if (
      callback10Result + callback9Result + callback10Result2 >
      allowedContextLength
    ) {
      if (value) {
        let items2 = callback3({
            unitMessages: messages2,
            tokenBudget: 0,
            shouldCutMessage: callback2,
            countUnitTokens: callback10,
          }),
          amount = allowedContextLength - callback10Result - callback10(items2);
        callback9Result > amount &&
          (value3 = callback3({
            unitMessages: [value],
            unitTokens: callback9Result,
            tokenBudget: amount,
            shouldCutMessage: () => true,
            countUnitTokens: callback10,
          })[0]);
      }
      messages2 = callback3({
        unitMessages: messages2,
        unitTokens: callback10Result2,
        tokenBudget:
          allowedContextLength -
          callback10Result -
          (value3 ? callback9(value3) : 0),
        shouldCutMessage: callback2,
        countUnitTokens: callback10,
      });
      flag3 = true;
    }
  }
  let items22 = [...messages2],
    callback10Result3 = callback10(messages2);
  flag3 &&
    (items22 = [...messages.slice(0, amount2).filter(callback), ...messages2]);
  let value4 = amount2,
    amount3 = flag3 ? -1 : list.length - 2;
  for (let index = amount3; index >= 0; index--) {
    let listEntry2 = list[index];
    value4 -= listEntry2.messages.length;
    if (
      (callback10Result3 += callback10(listEntry2.messages)) >
      allowedContextLength
    ) {
      let amount = value4 + listEntry2.messages.length - 1;
      for (let index2 = amount; index2 >= 0; index2--)
        callback(messages[index2]) && items22.unshift(messages[index2]);
      if ("assistant" === items22[0].role || isToolMessage(items22[0])) {
        let messages2Entry = messages2[0];
        for (
          ;
          items22.length &&
          items22[0] !== messages2Entry &&
          items22[0]?.role !== "user";

        )
          items22.shift();
      }
      break;
    }
    items22.unshift(...listEntry2.messages);
  }
  if (contextLimit > 0) {
    let length = items22.filter((item) => "system" === item.role).length,
      sliced = items22.slice(length),
      value = Math.max(0, sliced.length - contextLimit);
    for (; value > 0 && isToolMessage(sliced[value]); ) value--;
    items22 = [...items22.slice(0, length), ...sliced.slice(value)];
  }
  let callback12 = () => items22.findIndex((item) => !callback(item)),
    messages2Entry2 = messages2[0],
    value5 = items22[callback12()];
  if (callback2(value5)) {
    let index = messages.indexOf(value5),
      value = callback11(-1 === index ? amount2 : index);
    if (value) {
      let callback9Result = callback9(value),
        callback10Result = callback10(items22),
        callback8 = () =>
          callback10Result + callback9Result > allowedContextLength,
        callback13 = () => {
          let callback12Result = callback12(),
            count = 1;
          for (; isToolMessage(items22[callback12Result + count]); ) count++;
          let items2 = items22.splice(callback12Result, count);
          callback10Result -= callback10(items2);
        },
        flag = false,
        value2 = items22[callback12()];
      for (; value2 !== messages2Entry2; ) {
        let callback2Result = callback2(value2) && callback8(),
          matches = flag && value2?.role === "assistant" && !callback2(value2);
        if (!callback2Result && !matches) break;
        callback13();
        flag = true;
        value2 = items22[callback12()];
      }
      value2 === messages2Entry2 && value3
        ? items22.splice(callback12(), 0, value3)
        : callback2(value2) &&
          !callback8() &&
          items22.splice(callback12(), 0, value);
    }
  }
  return {
    skipped: Math.max(0, messages.length - items22.length),
    contextMessages: items22,
  };
};
let items3 = [": OPENROUTER PROCESSING"];
const ContextWindowTruncation = (props, json, callback7, callback8) => {
  let value2;
  if (json.trim())
    try {
      if (items3.includes(json.trim())) return;
      if ((value2 = JSON.parse(json)).error) {
        let text = "";
        text =
          "server_error" === value2.error.type
            ? "OpenAI is currently experiencing a server error. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              value2.error.message
            : `Sorry, the provider of this model has rejected your request (Message: ${value2.error.message || "(Unknown)"}). Please try again or contact support.`;
        callback8(Error(text));
        return;
      }
      let usage = value2?.usage;
      if (usage)
        for (let key in usage) {
          props.usage = props.usage || {};
          props.usage[key] = value2.usage[key];
        }
      value2?.citations && (props.citations = value2?.citations);
      if (!value2.choices || !value2.choices.length) return;
      let delta = value2?.choices?.[0]?.delta;
      if (!("string" != typeof delta.reasoning || delta.reasoning_content)) {
        delta.reasoning_content = delta.reasoning;
        delete delta.reasoning;
      }
      if (delta?.annotations) {
        props.citations = [...(props.citations || []), ...delta.annotations];
        delete delta.annotations;
      }
      if (Array.isArray(delta.images)) {
        props.images = props.images || [];
        let items = [];
        for (let item of delta.images) {
          let url = item?.image_url?.url;
          if (
            !(
              item &&
              !("index" in item) &&
              "string" == typeof url &&
              url.startsWith("data:")
            )
          ) {
            items.push(item);
            continue;
          }
          props.images.some((image) => image?.image_url?.url === url) ||
            props.images.push(item);
        }
        items.length ? (delta.images = items) : delete delta.images;
      }
      for (let key2 in ("reasoning_content" in delta &&
        null === delta.reasoning_content &&
        ("<think>" === delta.content
          ? ((props.reasoning_tag_convert_start = Date.now()),
            (delta.content = ""))
          : "</think>" === delta.content
            ? ((props.reasoning_tag_convert_finish = Date.now()),
              (delta.content = ""))
            : props.reasoning_tag_convert_start &&
              !props.reasoning_tag_convert_finish &&
              ((delta.reasoning_content = delta.content),
              (delta.content = ""))),
      delta.content &&
        "string" == typeof delta.content &&
        ("<think>\n" === delta.content || "<think>" === delta.content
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
            null !== value
          )
            if ("string" == typeof value) {
              if ("content" === key && Array.isArray(target.content)) {
                let value3 = target.content.findLast(
                  (item) => "text" === item.type,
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
            } else if (Array.isArray(value))
              for (let key3 in ((target[key] = target[key] || []), value)) {
                let object = value[key3],
                  index = object.index;
                for (
                  ("object" == typeof object && ("index" in object)) ||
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
            else if ("object" == typeof value)
              for (let key3 in ((target[key] = target[key] || {}), value))
                o({
                  target: target[key],
                  key: key3,
                  value: value[key3],
                  ignoreKeysIfExist,
                });
            else target[key] = value;
        })({
          target: props,
          key: key2,
          value: delta[key2],
          ignoreKeysIfExist: ["role", "id", "type", "format", "name"],
        });
      if (callback7) {
        props?.tool_calls?.length === 0 &&
          props.content &&
          delete props.tool_calls;
        callback7(props);
      }
      return value2.choices[0]?.finish_reason || value2.choices[0]?.finish;
    } catch (error) {
      console.error("stream error", error);
    }
};
function mergeAdjacentTextParts(
  value,
  value2 = `

`,
) {
  if (!value || !Array.isArray(value)) return value;
  let items = [],
    target = null;
  for (let item of value)
    if ("text" === item.type) {
      if (target) {
        let text = target.text,
          text2 = item.text;
        Object.assign(target, item);
        "string" == typeof text2 && "" !== text2.trim()
          ? (target.text = text + value2 + text2)
          : (target.text = text);
      } else {
        target = item;
        items.push(target);
      }
    } else {
      target = null;
      items.push(item);
    }
  return items;
}
function joinTextParts(value, value2 = "\n\n") {
  if (!value || !Array.isArray(value)) return value;
  let index = value.findIndex((item) => "text" === item.type),
    joined = value
      .filter((item) => "text" === item.type)
      .filter((item) => "string" == typeof item.text && "" !== item.text.trim())
      .map((item) => item.text)
      .join(value2),
    items = [...value.filter((item) => "text" !== item.type)];
  index >= 0 &&
    joined &&
    items.splice(index, 0, {
      type: "text",
      text: joined,
    });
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
