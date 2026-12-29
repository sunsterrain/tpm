import type { Message, CompletionChunk, CompletionDelta } from "../../../shared/types";
import { cutUnitToTokenBudget } from "./cutUnitToTokenBudget.ts";
import { estimateTextRangeTokens } from "./estimateTextRangeTokens.ts";
import { isToolMessage, isLetterCode, isDigitCode } from "./contextWindowTruncationHelpers.ts";

const isSystem = (message: Message) =>
  message.role === "system" || message.type === "training-message";

const shouldCutMessage = (message: Message) =>
  (message?.role === "assistant" && (message.tool_calls?.length! > 0 || !!message.function_call)) ||
  isToolMessage(message);

const truncateUnitMessages = (truncationOptions: any) => {
  const { tokenBudget, countUnitTokens } = truncationOptions;
  const withShortTexts = cutUnitToTokenBudget({
    ...truncationOptions,
    keepsShortTexts: true,
  });
  const unitTokenCount = countUnitTokens(withShortTexts);
  if (unitTokenCount <= tokenBudget) return withShortTexts;
  const withoutShortTexts = cutUnitToTokenBudget({
    ...truncationOptions,
    keepsShortTexts: false,
  });
  return countUnitTokens(withoutShortTexts) < unitTokenCount ? withoutShortTexts : withShortTexts;
};

const isBase64Code = (charCode: number) =>
  isDigitCode(charCode) ||
  isLetterCode(charCode) ||
  charCode === 43 ||
  charCode === 47 ||
  charCode === 61 ||
  charCode === 45 ||
  charCode === 95;

export const reserveContextHeadroom = (contextLengthOverride: any) => {
  const reservedTokens = Math.min(0.15 * contextLengthOverride!, 2000);
  return contextLengthOverride! - reservedTokens;
};

function estimateTextTokens(match: string) {
  let tokenCount = 0;
  let start = 0;
  let end = -1;
  let hasDigit = false;
  let hasLetter = false;
  const closeRun = (index: number) => {
    const runLength = index - end;
    if (runLength >= 32 && hasDigit && hasLetter) {
      tokenCount += estimateTextRangeTokens({
        text: match,
        start,
        end,
      });
      tokenCount += runLength / 1.4;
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
  tokenCount += estimateTextRangeTokens({
    text: match,
    start,
    end: match.length,
  });
  return Math.ceil(tokenCount);
}

export const truncateMessagesToContext = (
  {
    messages,
    contextLimit = 0,
    allowedContextLength,
    dependencies: {
      getEstimatedTokens,
      getUncachedEstimatedTokens = getEstimatedTokens,
      getTextContent,
    },
  }: {
    messages?: Message[];
    contextLimit?: number;
    allowedContextLength?: number;
    dependencies: Record<string, any>;
  } = {} as any,
) => {
  if (!messages || !messages.length)
    return {
      skipped: 0,
      contextMessages: [],
    };
  const messagesSet = new Set(messages);
  const countPartTokens = ({ text, isCutCandidate }: { text: string; isCutCandidate: boolean }) =>
    typeof text == "string" && text
      ? Math.max(
          (isCutCandidate ? getUncachedEstimatedTokens : getEstimatedTokens)(text),
          estimateTextTokens(text),
        )
      : 0;
  const weakMap = new WeakMap<any, any>();
  const getWeak = (message: Message) => {
    if (!weakMap.has(message)) {
      weakMap.set(
        message,
        countPartTokens({
          text: getTextContent(message.content),
          isCutCandidate: !messagesSet.has(message),
        }) +
          countPartTokens({
            text: [
              ...(message.tool_calls || []).map((item) => item?.function?.arguments),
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
  const countUnitTokens = (messages: Message[]) =>
    messages.reduce((accumulator, message: Message) => accumulator + getWeak(message), 0);
  const items: any[] = [];
  messages.forEach((message: Message) => {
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
  const findLastUserMessage = (endIndex: number) => {
    for (let index = endIndex - 1; index >= 0; index--) {
      if (messages[index].role === "user" && !isSystem(messages[index])) return messages[index];
    }
    return null;
  };
  let unitMessages = listEntry.messages;
  let lastUserMessage = null;
  let isLastUnitTruncated = false;
  if (shouldCutMessage(listEntry.messages[0])) {
    const unitTokenCount = countUnitTokens(messages.filter(isSystem));
    const precedingUserMessage = findLastUserMessage(lastUnitStart);
    lastUserMessage = precedingUserMessage;
    const unitTokens = countUnitTokens(unitMessages);
    const precedingMessageTokens = precedingUserMessage ? getWeak(precedingUserMessage) : 0;
    if (unitTokenCount + precedingMessageTokens + unitTokens > allowedContextLength!) {
      if (precedingUserMessage) {
        const messages = truncateUnitMessages({
          unitMessages,
          tokenBudget: 0,
          shouldCutMessage,
          countUnitTokens,
        });
        const tokenBudget = allowedContextLength! - unitTokenCount - countUnitTokens(messages);
        if (precedingMessageTokens > tokenBudget) {
          lastUserMessage = truncateUnitMessages({
            unitMessages: [precedingUserMessage],
            unitTokens: precedingMessageTokens,
            tokenBudget,
            shouldCutMessage: () => true,
            countUnitTokens,
          })[0];
        }
      }
      unitMessages = truncateUnitMessages({
        unitMessages,
        unitTokens,
        tokenBudget:
          allowedContextLength! - unitTokenCount - (lastUserMessage ? getWeak(lastUserMessage) : 0),
        shouldCutMessage,
        countUnitTokens,
      });
      isLastUnitTruncated = true;
    }
  }
  let contextMessages = [...unitMessages];
  let contextTokens = countUnitTokens(unitMessages);
  if (isLastUnitTruncated) {
    contextMessages = [...messages.slice(0, lastUnitStart).filter(isSystem), ...unitMessages];
  }
  let unitStart = lastUnitStart;
  const lastUnitIndex = isLastUnitTruncated ? -1 : list.length - 2;
  for (let index = lastUnitIndex; index >= 0; index--) {
    const listEntry = list[index];
    unitStart -= listEntry.messages.length;
    contextTokens += countUnitTokens(listEntry.messages);
    if (contextTokens > allowedContextLength!) {
      const lastUnitIndex = unitStart + listEntry.messages.length - 1;
      for (let systemIndex = lastUnitIndex; systemIndex >= 0; systemIndex--) {
        if (isSystem(messages[systemIndex])) {
          contextMessages.unshift(messages[systemIndex]);
        }
      }
      if (contextMessages[0].role === "assistant" || isToolMessage(contextMessages[0])) {
        const firstUnitMessage = unitMessages[0];
        while (
          contextMessages.length &&
          contextMessages[0] !== firstUnitMessage &&
          contextMessages[0]?.role !== "user"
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
    const recentMessages = contextMessages.slice(length);
    let startIndex = Math.max(0, recentMessages.length - contextLimit);
    while (startIndex > 0 && isToolMessage(recentMessages[startIndex])) startIndex--;
    contextMessages = [...contextMessages.slice(0, length), ...recentMessages.slice(startIndex)];
  }
  const getContextMessageIndex = () =>
    contextMessages.findIndex((contextMessage) => !isSystem(contextMessage));
  const firstUnitMessage = unitMessages[0];
  const contextMessage = contextMessages[getContextMessageIndex()];
  if (shouldCutMessage(contextMessage)) {
    const messageIndex = messages.indexOf(contextMessage);
    const precedingUserMessage = findLastUserMessage(
      messageIndex === -1 ? lastUnitStart : messageIndex,
    );
    if (precedingUserMessage) {
      const weak = getWeak(precedingUserMessage);
      let unitTokenCount = countUnitTokens(contextMessages);
      const exceedsContextLength = () => unitTokenCount + weak > allowedContextLength!;
      const dropContextMessage = () => {
        const contextMessageIndex = getContextMessageIndex();
        let count = 1;
        while (isToolMessage(contextMessages[contextMessageIndex + count])) count++;
        const messages = contextMessages.splice(contextMessageIndex, count);
        unitTokenCount -= countUnitTokens(messages);
      };
      let hasDroppedMessage = false;
      let message = contextMessages[getContextMessageIndex()];
      while (message !== firstUnitMessage) {
        const canDropMessage = shouldCutMessage(message) && exceedsContextLength();
        const canDropOrphanedReply =
          hasDroppedMessage && message?.role === "assistant" && !shouldCutMessage(message);
        if (!canDropMessage && !canDropOrphanedReply) break;
        dropContextMessage();
        hasDroppedMessage = true;
        message = contextMessages[getContextMessageIndex()];
      }
      if (message === firstUnitMessage && lastUserMessage) {
        contextMessages.splice(getContextMessageIndex(), 0, lastUserMessage);
      } else if (shouldCutMessage(message) && !exceedsContextLength()) {
        contextMessages.splice(getContextMessageIndex(), 0, precedingUserMessage);
      }
    }
  }
  return {
    skipped: Math.max(0, messages.length - contextMessages.length),
    contextMessages,
  };
};

const IGNORED_STREAM_LINES = [": OPENROUTER PROCESSING"];
function mergeDeltaValue({
  target,
  key,
  value: deltaValue,
  ignoreKeysIfExist = [],
}: {
  target: any;
  key: string;
  value: any;
  ignoreKeysIfExist?: string[];
}) {
  if ((!ignoreKeysIfExist.includes(key) || !target[key]) && deltaValue !== null) {
    if (typeof deltaValue == "string") {
      if (key === "content" && Array.isArray(target.content)) {
        let lastTextPart = target.content.findLast((item: any) => item.type === "text");
        if (!lastTextPart) {
          lastTextPart = {
            type: "text",
            text: "",
          };
          target.content.push(lastTextPart);
        }
        lastTextPart.text = (lastTextPart.text || "") + (deltaValue || "");
      } else target[key] = (target[key] || "") + (deltaValue || "");
    } else if (Array.isArray(deltaValue)) {
      target[key] = target[key] || [];
      for (const entryKey in deltaValue) {
        const deltaEntry = deltaValue[entryKey];
        let index = deltaEntry.index;
        if (!(typeof deltaEntry == "object" && "index" in deltaEntry)) {
          console.warn('Property "index" is missing in array item', deltaEntry);
          index = Number(entryKey);
        }
        while (
          deltaEntry?.type &&
          target[key][index]?.type &&
          target[key][index].type !== deltaEntry.type
        )
          index += 1;
        mergeDeltaValue({
          target: target[key],
          key: index,
          value: deltaEntry,
          ignoreKeysIfExist,
        });
      }
    } else if (typeof deltaValue == "object") {
      target[key] = target[key] || {};
      for (const nestedKey in deltaValue)
        mergeDeltaValue({
          target: target[key],
          key: nestedKey,
          value: deltaValue[nestedKey],
          ignoreKeysIfExist,
        });
    } else target[key] = deltaValue;
  }
}

interface ContextWindowTruncationProps {
  usage: any;
  citations: any;
  images: any;
  reasoning_tag_convert_start: any;
  reasoning_tag_convert_finish: any;
  thinking_tag_start: any;
  thinking_tag_finish: any;
  _reasoning_start: any;
  reasoning_content: any;
  _reasoning_finish: any;
  tool_calls: any;
  content: any;
}

export const ContextWindowTruncation = (
  props: any,
  json: string,
  onDelta: (completionResult: any) => void,
  onStreamError: (payload: Record<string, any>) => void,
) => {
  let parsedJson: CompletionChunk;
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
          props.usage[key] = parsedJson.usage![key];
        }
      }
      if (parsedJson?.citations) {
        props.citations = parsedJson?.citations;
      }
      if (!parsedJson.choices || !parsedJson.choices.length) return;
      const delta: CompletionDelta = parsedJson?.choices?.[0]?.delta!;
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
        const imageParts = [];
        for (const image of delta.images) {
          const url = image?.image_url?.url;
          if (
            !(image && !("index" in image) && typeof url == "string" && url.startsWith("data:"))
          ) {
            imageParts.push(image);
            continue;
          }
          if (!props.images.some((image: any) => image?.image_url?.url === url)) {
            props.images.push(image);
          }
        }
        if (imageParts.length) {
          delta.images = imageParts;
        } else {
          delete delta.images;
        }
      }
      if ("reasoning_content" in delta && delta.reasoning_content === null) {
        if (delta.content === "<think>") {
          props.reasoning_tag_convert_start = Date.now();
          delta.content = "";
        } else if (delta.content === "</think>") {
          props.reasoning_tag_convert_finish = Date.now();
          delta.content = "";
        } else {
          if (props.reasoning_tag_convert_start && !props.reasoning_tag_convert_finish) {
            delta.reasoning_content = delta.content;
            delta.content = "";
          }
        }
      }
      if (delta.content && typeof delta.content == "string") {
        if (delta.content === "<think>\n" || delta.content === "<think>") {
          props.thinking_tag_start = Date.now();
          delta.content = "";
        } else if (/^\n*<\/think>\n*$/.test(delta.content)) {
          props.thinking_tag_finish = Date.now();
          delta.content = "";
        } else {
          if (props.thinking_tag_start && !props.thinking_tag_finish) {
            delta.reasoning_content = delta.content;
            delta.content = "";
          }
        }
      }
      if (delta.reasoning_content && !props._reasoning_start) {
        props._reasoning_start = Date.now();
      }
      if (
        (delta.content || delta.tool_calls) &&
        props.reasoning_content &&
        !props._reasoning_finish
      ) {
        props._reasoning_finish = Date.now();
      }
      for (const key in delta)
        mergeDeltaValue({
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
      return parsedJson.choices[0]?.finish_reason || parsedJson.choices[0]?.finish;
    } catch (error) {
      console.error("stream error", error);
    }
  }
};

export function mergeAdjacentTextParts(
  content: any[],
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

export function joinTextParts(filtered: any[], separator = "\n\n") {
  if (!filtered || !Array.isArray(filtered)) return filtered;
  const index = filtered.findIndex((item) => item.type === "text");
  const combinedText = filtered
    .filter((item) => item.type === "text")
    .filter((item) => typeof item.text == "string" && item.text.trim() !== "")
    .map((item) => item.text)
    .join(separator);
  const items = [...filtered.filter((item) => item.type !== "text")];
  if (index >= 0 && combinedText) {
    items.splice(index, 0, {
      type: "text",
      text: combinedText,
    });
  }
  return items;
}
