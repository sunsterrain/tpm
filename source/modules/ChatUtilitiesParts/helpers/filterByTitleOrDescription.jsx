let callback4 = (text) => text.toLowerCase().replace(/[\s-()]+/g, "");
export let filterByTitleSearch = (items, text) => {
  if (!items?.length || !text?.trim()) return items;
  let mapped = text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((item) => callback4(item)),
    callback4Result = callback4(text);
  return items
    .filter((item) => {
      let callback4Result2 = callback4(item.title || "");
      return mapped.every((item2) => callback4Result2.includes(item2));
    })
    .map((item) => {
      let value2 = +!!callback4(item.title || "").includes(callback4Result);
      return {
        model: item,
        score: value2,
      };
    })
    .sort((left, right) => right.score - left.score)
    .map((item) => item.model);
};
export let filterByTitleOrDescription = (items, text) => {
  if (!items?.length || !text?.trim()) return items;
  let mapped = text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((item) => callback4(item)),
    callback4Result = callback4(text);
  return items
    .filter((item) => {
      let callback4Result2 = callback4(item.title || ""),
        callback4Result3 = callback4(item.description || ""),
        callback4Result4 = callback4(item.id || "");
      return mapped.every(
        (item2) =>
          callback4Result2.includes(item2) ||
          callback4Result3.includes(item2) ||
          callback4Result4.includes(item2),
      );
    })
    .map((item) => {
      let callback4Result2 = callback4(item.title || ""),
        callback4Result3 = callback4(item.description || "");
      return {
        plugin: item,
        score:
          callback4Result2.includes(callback4Result) ||
          callback4Result3.includes(callback4Result)
            ? 1
            : 0,
      };
    })
    .sort((left, right) => right.score - left.score)
    .map((item) => item.plugin);
};
