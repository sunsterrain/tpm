import { getTextParts } from "../ContextWindowTruncation.jsx";
import { handleMessageSlots } from "./handleMessageSlots.jsx";
export const handleUnitMessagesUnitTokens = ({
  unitMessages,
  unitTokens,
  tokenBudget,
  shouldCutMessage,
  countUnitTokens,
  keepsShortTexts,
}) => {
  const mapped = unitMessages.map((unitMessage) => {
    if (!shouldCutMessage(unitMessage)) return [];
    const filtered = getTextParts(unitMessage).filter(
      (textPart) => !keepsShortTexts || textPart.text.length > 256,
    );
    return filtered.length &&
      countUnitTokens([
        handleMessageSlots({
          message: unitMessage,
          slots: filtered,
          keptLengths: filtered.map(() => 0),
        }),
      ]) < countUnitTokens([unitMessage])
      ? filtered
      : [];
  });
  const mapped2 = mapped.flat().map((item) => item.text.length);
  const total = mapped2.reduce((accumulator, item) => accumulator + item, 0);
  if (total === 0) return unitMessages;
  const callback = (totalBudget) => {
    const value2 = (({ lengths, totalBudget }) => {
      const ArrayResult = Array(lengths.length);
      let totalBudget2 = totalBudget;
      const sorted = lengths
        .map((length, index) => index)
        .sort((left, right) => lengths[left] - lengths[right]);
      sorted.forEach((item, index) => {
        const value4 = Math.floor(totalBudget2 / (sorted.length - index));
        const value5 = Math.min(lengths[item], value4);
        ArrayResult[item] = value5;
        totalBudget2 -= value5;
      });
      return ArrayResult;
    })({
      lengths: mapped2,
      totalBudget,
    });
    let count = 0;
    return unitMessages.map((unitMessage, index) => {
      const slots = mapped[index];
      if (!slots.length) return unitMessage;
      const mapped3 = slots.map((slot) => {
        const value3 = (({ text, maxCharacters }) => {
          if (text.length <= maxCharacters) return text.length;
          const value4 = Math.max(0, maxCharacters);
          const value5 = text.charCodeAt(value4 - 1);
          return value4 > 0 && value5 >= 55296 && value5 <= 56319
            ? value4 - 1
            : value4;
        })({
          text: slot.text,
          maxCharacters: value2[count],
        });
        count++;
        return value3;
      });
      const handleMessageSlotsResult = handleMessageSlots({
        message: unitMessage,
        slots,
        keptLengths: mapped3,
      });
      return countUnitTokens([handleMessageSlotsResult]) <
        countUnitTokens([unitMessage])
        ? handleMessageSlotsResult
        : unitMessage;
    });
  };
  if (tokenBudget <= 0) return callback(0);
  const _ = callback(0);
  const countUnitTokensResult = countUnitTokens(_);
  const amount = tokenBudget - countUnitTokensResult;
  if (amount <= 0) return _;
  let total2 = total;
  let unitMessages2 = unitMessages;
  let unitTokens2 = unitTokens ?? countUnitTokens(unitMessages2);
  for (let index = 0; index < 8; index++) {
    if (unitTokens2 <= tokenBudget || total2 === 0) return unitMessages2;
    unitTokens2 = countUnitTokens(
      (unitMessages2 = callback(
        (total2 = Math.max(
          0,
          Math.min(
            total2 - 1,
            Math.floor(
              (amount / Math.max(1, unitTokens2 - countUnitTokensResult)) *
                total2 *
                (index < 4 ? 0.95 : 0.8),
            ),
          ),
        )),
      )),
    );
  }
  return unitTokens2 <= tokenBudget ? unitMessages2 : _;
};
