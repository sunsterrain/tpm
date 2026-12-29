import type { ContentPart, ToolCall } from "../../shared/types";

export const omitKeysDeep = (value: ContentPart | ToolCall, signatureFieldNames: string[]): any =>
  Array.isArray(value)
    ? value.map((item) => omitKeysDeep(item, signatureFieldNames))
    : value && typeof value == "object"
      ? Object.fromEntries(
          Object.entries(value)
            .filter(([key]) => !signatureFieldNames.includes(key))
            .map(([entryKey, entryValue]) => [
              entryKey,
              omitKeysDeep(entryValue, signatureFieldNames),
            ]),
        )
      : value;
