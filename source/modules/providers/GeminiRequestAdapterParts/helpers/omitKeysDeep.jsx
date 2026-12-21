export let omitKeysDeep = (value, value3) =>
  Array.isArray(value)
    ? value.map((item) => omitKeysDeep(item, value3))
    : value && "object" == typeof value
      ? Object.fromEntries(
          Object.entries(value)
            .filter(([value4]) => !value3.includes(value4))
            .map(([value4, value5]) => [value4, omitKeysDeep(value5, value3)]),
        )
      : value;
