export let uniqueTagsByName = (items) =>
  Array.from(
    new Map(
      items
        ?.flatMap((item) => item.tags || [])
        .map((item) => [item.name, item]),
    ),
    ([value2, value3]) => value3,
  );
