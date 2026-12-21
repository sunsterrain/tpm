export const handleTextQuery = ({ text, query, radius = 60 }) => {
  let n = text.toLowerCase(),
    i = query.toLowerCase(),
    o = n.indexOf(i);
  if (o < 0)
    return {
      line: null,
      snippet: text.slice(0, 2 * radius),
    };
  let s = text.slice(0, o).split("\n").length,
    a = Math.max(0, o - radius),
    l = Math.min(text.length, o + i.length + radius),
    c = text.slice(0, a).split("\n").length,
    d = text.slice(a, l).split("\n");
  return {
    line: s,
    snippet: d
      .map((t, r) => {
        let n = 0 === r && a > 0 ? "…" : "",
          i = r === d.length - 1 && l < text.length ? "…" : "";
        return `${c + r}|${n}${t}${i}`;
      })
      .join("\n"),
  };
};
