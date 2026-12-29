import type { ContentPart } from "../../shared/types";
export const getMatchSnippet = ({
  text,
  query,
  radius = 60,
}: {
  text: string;
  query: string;
  radius?: number;
}) => {
  const lowerCased = text.toLowerCase();
  const lowerCasedQuery = query.toLowerCase();
  const index = lowerCased.indexOf(lowerCasedQuery);
  if (index < 0)
    return {
      line: null,
      snippet: text.slice(0, 2 * radius),
    };
  const lineNumber = text.slice(0, index).split("\n").length;
  const snippetStart = Math.max(0, index - radius);
  const snippetEnd = Math.min(text.length, index + lowerCasedQuery.length + radius);
  const firstLineNumber = text.slice(0, snippetStart).split("\n").length;
  const parts = text.slice(snippetStart, snippetEnd).split("\n");
  return {
    line: lineNumber,
    snippet: parts
      .map((part: string, index: number) => {
        const leadingEllipsis = index === 0 && snippetStart > 0 ? "…" : "";
        const trailingEllipsis = index === parts.length - 1 && snippetEnd < text.length ? "…" : "";
        return `${firstLineNumber + index}|${leadingEllipsis}${part}${trailingEllipsis}`;
      })
      .join("\n"),
  };
};
