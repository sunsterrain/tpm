export const asArray = <Item>(value: Item[] | null | undefined): Item[] =>
  Array.isArray(value) ? value : [];

export const uniqueTagsByName = <Tag extends { name: string }>(
  items: Array<{ tags?: Tag[] | null }> | null | undefined,
) =>
  Array.from(
    new Map(items?.flatMap((item) => item.tags || []).map((tag) => [tag.name, tag])),
    ([name, tag]) => tag,
  );

const textEncoder = new TextEncoder();
export const jsonByteLength = (data: unknown) => textEncoder.encode(JSON.stringify(data)).length;

export const tryParseJson = (json: string | null | undefined) => {
  try {
    return JSON.parse(json as string);
  } catch (error) {
    return null;
  }
};
