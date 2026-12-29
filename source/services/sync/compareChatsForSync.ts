import stableStringify from "fast-json-stable-stringify";
import type { Chat } from "../../shared/types";

function trimLongDecimals(inputValue: string, number: number) {
  if (typeof number == "number") {
    const numberText = number.toString();
    if (numberText.includes(".")) {
      const [integerPart, decimalPart] = numberText.split(".");
      if (decimalPart.length > 10) return Number(`${integerPart}.${decimalPart.substring(0, 10)}`);
    }
  }
  return number;
}

const normaliseForComparison = (remoteChat: Chat) => ({
  ...JSON.parse(JSON.stringify(remoteChat, trimLongDecimals)),
  syncedAt: null,
  deletedAt: null,
});

export const compareChatsForSync = (remoteChat: Chat, localChat: Chat) => ({
  equal:
    stableStringify(normaliseForComparison(remoteChat)) ===
    stableStringify(normaliseForComparison(localChat)),
});
