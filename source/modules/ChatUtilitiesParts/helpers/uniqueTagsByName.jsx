export const uniqueTagsByName = (items) =>
  Array.from(
    new Map(
      items?.flatMap((item) => item.tags || []).map((tag) => [tag.name, tag]),
    ),
    ([name, tag]) => tag,
  );
