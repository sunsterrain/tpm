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
  const value = Math.max(0, index - radius);
  const value2 = Math.min(text.length, index + lowerCased2.length + radius);
  const length2 = text.slice(0, value).split("\n").length;
  const parts = text.slice(value, value2).split("\n");
  return {
    line: length,
    snippet: parts
      .map((part, index) => {
        const text2 = index === 0 && value > 0 ? "…" : "";
        const text3 =
          index === parts.length - 1 && value2 < text.length ? "…" : "";
        return `${length2 + index}|${text2}${part}${text3}`;
      })
      .join("\n"),
  };
};
