export const handleTextQuery = ({ text, query, radius = 60 }) => {
  let lowerCased = text.toLowerCase(),
    lowerCased2 = query.toLowerCase(),
    index = lowerCased.indexOf(lowerCased2);
  if (index < 0)
    return {
      line: null,
      snippet: text.slice(0, 2 * radius),
    };
  let length = text.slice(0, index).split("\n").length,
    value = Math.max(0, index - radius),
    value2 = Math.min(text.length, index + lowerCased2.length + radius),
    length2 = text.slice(0, value).split("\n").length,
    parts = text.slice(value, value2).split("\n");
  return {
    line: length,
    snippet: parts
      .map((part, index2) => {
        let text2 = index2 === 0 && value > 0 ? "…" : "",
          text3 =
            index2 === parts.length - 1 && value2 < text.length ? "…" : "";
        return `${length2 + index2}|${text2}${part}${text3}`;
      })
      .join("\n"),
  };
};
