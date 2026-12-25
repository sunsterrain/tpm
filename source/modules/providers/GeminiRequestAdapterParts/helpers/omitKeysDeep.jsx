export const omitKeysDeep = (value, signatureFieldNames) =>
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
