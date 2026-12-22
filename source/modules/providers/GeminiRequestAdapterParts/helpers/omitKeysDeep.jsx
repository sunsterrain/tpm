export const omitKeysDeep = (value, signatureFieldNames) =>
  Array.isArray(value)
    ? value.map((item) => omitKeysDeep(item, signatureFieldNames))
    : value && typeof value == "object"
      ? Object.fromEntries(
          Object.entries(value)
            .filter(([key]) => !signatureFieldNames.includes(key))
            .map(([value4, value5]) => [
              value4,
              omitKeysDeep(value5, signatureFieldNames),
            ]),
        )
      : value;
