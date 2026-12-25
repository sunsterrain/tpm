export function cloneValue(original) {
  return typeof structuredClone !== "undefined"
    ? structuredClone(original)
    : JSON.parse(JSON.stringify(original));
}

export const asArray = (folderList) =>
  Array.isArray(folderList) ? folderList : [];

export const uniqueTagsByName = (items) =>
  Array.from(
    new Map(
      items?.flatMap((item) => item.tags || []).map((tag) => [tag.name, tag]),
    ),
    ([name, tag]) => tag,
  );

export function isDeepEqual(previousState, mapped) {
  if (previousState === mapped) return true;
  if (
    typeof previousState != "object" ||
    previousState === null ||
    typeof mapped != "object" ||
    mapped === null
  )
    return previousState === mapped;
  if (Array.isArray(previousState) && Array.isArray(mapped)) {
    if (previousState.length !== mapped.length) return false;
    for (let index = 0; index < previousState.length; index++) {
      if (!isDeepEqual(previousState[index], mapped[index])) return false;
    }
    return true;
  }
  const keys = Object.keys(previousState);
  const mappedKeys = Object.keys(mapped);
  if (keys.length !== mappedKeys.length) return false;
  for (const key of keys) {
    if (
      !mappedKeys.includes(key) ||
      !isDeepEqual(previousState[key], mapped[key])
    )
      return false;
  }
  return true;
}

const textEncoder = new TextEncoder();
export const jsonByteLength = (data) =>
  textEncoder.encode(JSON.stringify(data)).length;

export const tryParseJson = (json) => {
  try {
    return JSON.parse(json);
  } catch (error) {
    return null;
  }
};
