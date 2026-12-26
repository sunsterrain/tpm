export function cloneValue<Value>(original: Value): any {
  return typeof structuredClone !== "undefined"
    ? structuredClone(original)
    : JSON.parse(JSON.stringify(original));
}

export const asArray = <Item>(value: Item[] | null | undefined): Item[] =>
  Array.isArray(value) ? value : [];

export const uniqueTagsByName = <Tag extends { name: string }>(
  items: Array<{ tags?: Tag[] | null }> | null | undefined,
) =>
  Array.from(
    new Map(items?.flatMap((item) => item.tags || []).map((tag) => [tag.name, tag])),
    ([name, tag]) => tag,
  );

export function isDeepEqual(left: any, right: any): boolean {
  if (left === right) return true;
  if (typeof left != "object" || left === null || typeof right != "object" || right === null)
    return left === right;
  if (Array.isArray(left) && Array.isArray(right)) {
    if (left.length !== right.length) return false;
    for (let index = 0; index < left.length; index++) {
      if (!isDeepEqual(left[index], right[index])) return false;
    }
    return true;
  }
  const keys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (keys.length !== rightKeys.length) return false;
  for (const key of keys) {
    if (!rightKeys.includes(key) || !isDeepEqual(left[key], right[key])) return false;
  }
  return true;
}

const textEncoder = new TextEncoder();
export const jsonByteLength = (data: unknown) => textEncoder.encode(JSON.stringify(data)).length;

export const tryParseJson = (json: string | null | undefined): any => {
  try {
    return JSON.parse(json as string);
  } catch (error) {
    return null;
  }
};
