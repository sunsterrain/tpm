export let uniqueTagsByName = (items) =>
  Array.from(
    new Map(
      items
        ?.flatMap((value2) => value2.tags || [])
        .map((value2) => [value2.name, value2]),
    ),
    ([value2, value3]) => value3,
  );
