const normalizeForSearch = (text) =>
  text.toLowerCase().replace(/[\s-()]+/g, "");
export const filterByTitleSearch = (items, text) => {
  if (!items?.length || !text?.trim()) return items;
  const mapped = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((item) => normalizeForSearch(item));
  const normalizedForSearch = normalizeForSearch(text);
  return items
    .filter((item) => {
      const callback4Result = normalizeForSearch(item.title || "");
      return mapped.every((searchTerm) => callback4Result.includes(searchTerm));
    })
    .map((item) => {
      const score = +!!normalizeForSearch(item.title || "").includes(
        normalizedForSearch,
      );
      return {
        model: item,
        score,
      };
    })
    .sort((left, right) => right.score - left.score)
    .map((item) => item.model);
};
export const filterByTitleOrDescription = (items, text) => {
  if (!items?.length || !text?.trim()) return items;
  const mapped = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((item) => normalizeForSearch(item));
  const normalizedForSearch = normalizeForSearch(text);
  return items
    .filter((item) => {
      const callback4Result = normalizeForSearch(item.title || "");
      const callback4Result3 = normalizeForSearch(item.description || "");
      const callback4Result4 = normalizeForSearch(item.id || "");
      return mapped.every(
        (searchWord) =>
          callback4Result.includes(searchWord) ||
          callback4Result3.includes(searchWord) ||
          callback4Result4.includes(searchWord),
      );
    })
    .map((item) => {
      const callback4Result2 = normalizeForSearch(item.title || "");
      const callback4Result3 = normalizeForSearch(item.description || "");
      return {
        plugin: item,
        score:
          callback4Result2.includes(normalizedForSearch) ||
          callback4Result3.includes(normalizedForSearch)
            ? 1
            : 0,
      };
    })
    .sort((left, right) => right.score - left.score)
    .map((item) => item.plugin);
};
