import { generateNanoId } from "./generateNanoId.ts";

interface Searchable {
  id?: string;
  title?: string;
  description?: string;
}

const normalizeForSearch = (text: string) => text.toLowerCase().replace(/[\s-()]+/g, "");

export const filterByTitleSearch = <Item extends Searchable>(
  items: Item[],
  text?: string | null,
): Item[] => {
  if (!items?.length || !text?.trim()) return items;
  const searchTerms = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((item) => normalizeForSearch(item));
  const normalizedForSearch = normalizeForSearch(text);
  return items
    .filter((item) => {
      const normalizedTitle = normalizeForSearch(item.title || "");
      return searchTerms.every((searchTerm) => normalizedTitle.includes(searchTerm));
    })
    .map((item) => {
      const score = +!!normalizeForSearch(item.title || "").includes(normalizedForSearch);
      return {
        model: item,
        score,
      };
    })
    .sort((left, right) => right.score - left.score)
    .map((item) => item.model);
};

export const filterByTitleOrDescription = <Item extends Searchable>(
  items: Item[],
  text?: string | null,
): Item[] => {
  if (!items?.length || !text?.trim()) return items;
  const searchTerms = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((item) => normalizeForSearch(item));
  const normalizedForSearch = normalizeForSearch(text);
  return items
    .filter((item) => {
      const normalizedTitle = normalizeForSearch(item.title || "");
      const normalizedDescription = normalizeForSearch(item.description || "");
      const normalizedId = normalizeForSearch(item.id || "");
      return searchTerms.every(
        (searchWord) =>
          normalizedTitle.includes(searchWord) ||
          normalizedDescription.includes(searchWord) ||
          normalizedId.includes(searchWord),
      );
    })
    .map((plugin) => {
      const normalizedTitle = normalizeForSearch(plugin.title || "");
      const normalizedDescription = normalizeForSearch(plugin.description || "");
      return {
        plugin,
        score:
          normalizedTitle.includes(normalizedForSearch) ||
          normalizedDescription.includes(normalizedForSearch)
            ? 1
            : 0,
      };
    })
    .sort((left, right) => right.score - left.score)
    .map((item) => item.plugin);
};

export const escapeJsonString = <Value>(text: Value): Value | string =>
  typeof text != "string"
    ? text
    : text.replace(/[\\"\u0000-\u001F\u2028\u2029]/g, function (match) {
        switch (match) {
          case '"':
            return '\\"';
          case "\\":
            return "\\\\";
          case "\b":
            return "\\b";
          case "\f":
            return "\\f";
          case "\n":
            return "\\n";
          case "\r":
            return "\\r";
          case "	":
            return "\\t";
          case "\u2028":
            return "\\u2028";
          case "\u2029":
            return "\\u2029";
          default:
            return "\\u" + ("0000" + match.charCodeAt(0).toString(16)).slice(-4);
        }
      });

export const formatBytes = (byteCount: number, decimals = 2) => {
  if (byteCount === 0) return "0 Bytes";
  const unitIndex = Math.floor(Math.log(byteCount) / Math.log(1000));
  return `${parseFloat((byteCount / Math.pow(1000, unitIndex)).toFixed(decimals < 0 ? 0 : decimals))} ${["Bytes", "KB", "MB", "GB", "TB"][unitIndex]}`;
};

export const formatTokenCount = (contextLength: number) =>
  contextLength >= 1_000_000
    ? `${(contextLength / 1_000_000).toFixed(0)}M`
    : contextLength >= 1000
      ? `${(contextLength / 1000).toFixed(0)}K`
      : contextLength;

export const createShortId = () => generateNanoId(10);
