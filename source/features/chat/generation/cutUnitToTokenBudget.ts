import type { Message } from "../../../shared/types";
import type { ContentPart } from "../../../shared/types";
import { getTextParts } from "./contextWindowTruncationHelpers.ts";
import { cutMessageText } from "./cutMessageText.ts";

function getCharacterLimits({ lengths, totalBudget }: { lengths: number[]; totalBudget: number }) {
  const allottedLengths = Array(lengths.length);
  let remainingBudget = totalBudget;
  const indexesByLength = lengths
    .map((length, index: number) => index)
    .sort((left, right) => lengths[left] - lengths[right]);
  indexesByLength.forEach((item, index: number) => {
    const fairShare = Math.floor(remainingBudget / (indexesByLength.length - index));
    const allottedLength = Math.min(lengths[item], fairShare);
    allottedLengths[item] = allottedLength;
    remainingBudget -= allottedLength;
  });
  return allottedLengths;
}

function getSafeLength({ text, maxCharacters }: { text: string; maxCharacters: number }) {
  if (text.length <= maxCharacters) return text.length;
  const cutIndex = Math.max(0, maxCharacters);
  const lastCharCode = text.charCodeAt(cutIndex - 1);
  return cutIndex > 0 && lastCharCode >= 55296 && lastCharCode <= 56319 ? cutIndex - 1 : cutIndex;
}

export const cutUnitToTokenBudget = ({
  unitMessages,
  unitTokens,
  tokenBudget,
  shouldCutMessage,
  countUnitTokens,
  keepsShortTexts,
}: {
  unitMessages: Message[];
  unitTokens: any;
  tokenBudget: any;
  shouldCutMessage: (...args: any[]) => any;
  countUnitTokens: (emptyMessages: Record<string, any>[]) => any;
  keepsShortTexts: boolean;
}) => {
  const textSlotsByMessage = unitMessages.map((unitMessage) => {
    if (!shouldCutMessage(unitMessage)) return [];
    const matchingTextParts = getTextParts(unitMessage).filter(
      (textPart) => !keepsShortTexts || textPart.text.length > 256,
    );
    return matchingTextParts.length &&
      countUnitTokens([
        cutMessageText({
          message: unitMessage,
          slots: matchingTextParts,
          keptLengths: matchingTextParts.map(() => 0),
        }),
      ]) < countUnitTokens([unitMessage])
      ? matchingTextParts
      : [];
  });
  const textLengths = textSlotsByMessage.flat().map((item) => item.text.length);
  const total = textLengths.reduce((accumulator, item) => accumulator + item, 0);
  if (total === 0) return unitMessages;
  const truncateToBudget = (totalBudget: number) => {
    const characterLimits = getCharacterLimits({
      lengths: textLengths,
      totalBudget,
    });
    let count = 0;
    return unitMessages.map((unitMessage, index: number) => {
      const slots = textSlotsByMessage[index];
      if (!slots.length) return unitMessage;
      const keptLengths = slots.map((slot) => {
        const safeLength = getSafeLength({
          text: slot.text,
          maxCharacters: characterLimits[count],
        });
        count++;
        return safeLength;
      });
      const messageSlots = cutMessageText({
        message: unitMessage,
        slots,
        keptLengths,
      });
      return countUnitTokens([messageSlots]) < countUnitTokens([unitMessage])
        ? messageSlots
        : unitMessage;
    });
  };
  if (tokenBudget <= 0) return truncateToBudget(0);
  const emptyMessages = truncateToBudget(0);
  const unitTokenCount = countUnitTokens(emptyMessages);
  const remainingTokens = tokenBudget - unitTokenCount;
  if (remainingTokens <= 0) return emptyMessages;
  let budget = total;
  let currentMessages = unitMessages;
  let currentTokens = unitTokens ?? countUnitTokens(currentMessages);
  for (let index = 0; index < 8; index++) {
    if (currentTokens <= tokenBudget || budget === 0) return currentMessages;
    budget = Math.max(
      0,
      Math.min(
        budget - 1,
        Math.floor(
          (remainingTokens / Math.max(1, currentTokens - unitTokenCount)) *
            budget *
            (index < 4 ? 0.95 : 0.8),
        ),
      ),
    );
    currentMessages = truncateToBudget(budget);
    currentTokens = countUnitTokens(currentMessages);
  }
  return currentTokens <= tokenBudget ? currentMessages : emptyMessages;
};
