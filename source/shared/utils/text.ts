import lodash from "lodash";
import { nanoid } from "nanoid";

interface Searchable {
  id?: string;
  title?: string;
  description?: string;
}

const normalizeForSearch = (text: string) => text.toLowerCase().replace(/[\s-()]+/g, "");

function filterBySearch<Item extends Searchable>(
  items: Item[],
  text: string | null | undefined,
  searchedFields: Array<keyof Searchable>,
  rankedFields: Array<keyof Searchable>,
): Item[] {
  if (!items?.length || !text?.trim()) return items;
  const searchTerms = text.trim().split(/\s+/).map(normalizeForSearch);
  const wholeText = normalizeForSearch(text);
  const fieldsInclude = (item: Item, fields: Array<keyof Searchable>, term: string) =>
    fields.some((field) => normalizeForSearch(item[field] || "").includes(term));
  const matches = items.filter((item) =>
    searchTerms.every((searchTerm) => fieldsInclude(item, searchedFields, searchTerm)),
  );
  // Items containing the whole search text come first; the rest keep their order.
  return lodash.sortBy(matches, (item) => (fieldsInclude(item, rankedFields, wholeText) ? 0 : 1));
}

export const filterByTitleSearch = <Item extends Searchable>(
  items: Item[],
  text?: string | null,
): Item[] => filterBySearch(items, text, ["title"], ["title"]);

export const filterByTitleOrDescription = <Item extends Searchable>(
  items: Item[],
  text?: string | null,
): Item[] => filterBySearch(items, text, ["title", "description", "id"], ["title", "description"]);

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

export const createShortId = () => nanoid(10);
