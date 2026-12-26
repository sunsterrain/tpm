export const omitKeysDeep = (value: any, signatureFieldNames: any): any =>
  Array.isArray(value)
    ? value.map((item): any => omitKeysDeep(item, signatureFieldNames))
    : value && typeof value == "object"
      ? Object.fromEntries(
          Object.entries(value)
            .filter(([key]) => !signatureFieldNames.includes(key))
            .map(([entryKey, entryValue]): any => [
              entryKey,
              omitKeysDeep(entryValue, signatureFieldNames),
            ]),
        )
      : value;
