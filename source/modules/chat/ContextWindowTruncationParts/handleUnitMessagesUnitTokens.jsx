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
  let mapped = unitMessages.map((unitMessage) => {
      if (!shouldCutMessage(unitMessage)) return [];
      let filtered = getTextParts(unitMessage).filter(
        (item) => !keepsShortTexts || item.text.length > 256,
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
    }),
    mapped2 = mapped.flat().map((item) => item.text.length),
    total = mapped2.reduce((accumulator, item) => accumulator + item, 0);
  if (total === 0) return unitMessages;
  let callback = (value) => {
    let value2 = (({ lengths, totalBudget }) => {
        let ArrayResult = Array(lengths.length),
          value3 = totalBudget,
          sorted = lengths
            .map((length, index) => index)
            .sort((left, right) => lengths[left] - lengths[right]);
        sorted.forEach((item, index) => {
          let value4 = Math.floor(value3 / (sorted.length - index)),
            value5 = Math.min(lengths[item], value4);
          ArrayResult[item] = value5;
          value3 -= value5;
        });
        return ArrayResult;
      })({
        lengths: mapped2,
        totalBudget: value,
      }),
      count = 0;
    return unitMessages.map((unitMessage, index) => {
      let items = mapped[index];
      if (!items.length) return unitMessage;
      let mapped3 = items.map((item) => {
          let value3 = (({ text, maxCharacters }) => {
            if (text.length <= maxCharacters) return text.length;
            let value4 = Math.max(0, maxCharacters),
              value5 = text.charCodeAt(value4 - 1);
            return value4 > 0 && value5 >= 55296 && value5 <= 56319
              ? value4 - 1
              : value4;
          })({
            text: item.text,
            maxCharacters: value2[count],
          });
          count++;
          return value3;
        }),
        handleMessageSlotsResult = handleMessageSlots({
          message: unitMessage,
          slots: items,
          keptLengths: mapped3,
        });
      return countUnitTokens([handleMessageSlotsResult]) <
        countUnitTokens([unitMessage])
        ? handleMessageSlotsResult
        : unitMessage;
    });
  };
  if (tokenBudget <= 0) return callback(0);
  let _ = callback(0),
    countUnitTokensResult = countUnitTokens(_),
    amount = tokenBudget - countUnitTokensResult;
  if (amount <= 0) return _;
  let value6 = total,
    value7 = unitMessages,
    value8 = unitTokens ?? countUnitTokens(value7);
  for (let index = 0; index < 8; index++) {
    if (value8 <= tokenBudget || value6 === 0) return value7;
    value8 = countUnitTokens(
      (value7 = callback(
        (value6 = Math.max(
          0,
          Math.min(
            value6 - 1,
            Math.floor(
              (amount / Math.max(1, value8 - countUnitTokensResult)) *
                value6 *
                (index < 4 ? 0.95 : 0.8),
            ),
          ),
        )),
      )),
    );
  }
  return value8 <= tokenBudget ? value7 : _;
};
