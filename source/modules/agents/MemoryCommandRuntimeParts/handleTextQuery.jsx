export const handleTextQuery = ({ text, query, radius = 60 }) => {
  const lowerCased = text.toLowerCase();
  const lowerCased2 = query.toLowerCase();
  const index = lowerCased.indexOf(lowerCased2);
  if (index < 0)
    return {
      line: null,
      snippet: text.slice(0, 2 * radius),
    };
  const length = text.slice(0, index).split("\n").length;
  const snippetStart = Math.max(0, index - radius);
  const snippetEnd = Math.min(text.length, index + lowerCased2.length + radius);
  const length2 = text.slice(0, snippetStart).split("\n").length;
  const parts = text.slice(snippetStart, snippetEnd).split("\n");
  return {
    line: length,
    snippet: parts
      .map((part, index) => {
        const leadingEllipsis = index === 0 && snippetStart > 0 ? "…" : "";
        const trailingEllipsis =
          index === parts.length - 1 && snippetEnd < text.length ? "…" : "";
        return `${length2 + index}|${leadingEllipsis}${part}${trailingEllipsis}`;
      })
      .join("\n"),
  };
};
