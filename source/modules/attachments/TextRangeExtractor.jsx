let e,
  MAX_TEXT_RANGE_LINES = 2e4,
  MAX_TEXT_RANGE_CHARACTERS = 5e5,
  splitLines = (t) => {
    let e = t ? t.split(/\r\n|\r|\n/) : [];
    "" === e.at(-1) && e.pop();
    return e;
  };
const extractTextRange = ({
  text,
  startLine = 1,
  endLine = 1 / 0,
  startColumn = 1,
  maxLines = MAX_TEXT_RANGE_LINES,
  maxCharacters = MAX_TEXT_RANGE_CHARACTERS,
  pattern,
  numbered = false,
}) => {
  let h = splitLines(text),
    c = [],
    p = maxCharacters,
    g = null,
    y = null;
  for (let t = startLine; t <= Math.min(endLine, h.length); t++) {
    let r = h[t - 1],
      n = void 0 === pattern ? null : r.indexOf(pattern);
    if (-1 === n) continue;
    let i =
      void 0 !== pattern
        ? Math.max(0, n - 100)
        : t === startLine
          ? startColumn - 1
          : 0;
    if (i > r.length) throw Error("startColumn is past the end of the line.");
    let o = numbered ? `${t}:${r.length + 1}: `.length : 0,
      f = p - o;
    if (c.length >= maxLines || f <= 1) {
      g = t;
      y = void 0 !== pattern ? 1 : i + 1;
      break;
    }
    let d =
      void 0 !== pattern ? Math.min(f, Math.max(500, pattern.length + 100)) : f;
    if (void 0 !== pattern && d < pattern.length) {
      g = t;
      y = 1;
      break;
    }
    void 0 !== pattern && n + pattern.length > i + d && (i = n);
    i > 0 && /[\uDC00-\uDFFF]/.test(r[i]) && i--;
    let m = Math.min(r.length, i + d);
    m < r.length && /[\uD800-\uDBFF]/.test(r[m - 1]) && m--;
    c.push({
      lineNumber: t,
      text: r.slice(i, m),
      ...(i
        ? {
            startColumn: i + 1,
          }
        : {}),
      ...(i || m < r.length
        ? {
            truncated: true,
          }
        : {}),
    });
    p -= m - i + o + 1;
    if (void 0 === pattern && m < r.length) {
      g = t;
      y = m + 1;
      break;
    }
  }
  return {
    totalLines: h.length,
    lines: c,
    truncated: null !== g || c.some((t) => t.truncated),
    nextStartLine: g,
    nextStartColumn: y,
  };
};
let estimateTokenCount = (t) =>
    t && "string" == typeof t
      ? Math.max(
          Math.round(1.33 * t.split(" ").length),
          Math.round(t.length / 4),
        )
      : 0,
  estimateTokenCountMemoized =
    ((e = new Map()),
    (...t) => {
      let r = JSON.stringify(t);
      if (e.has(r)) return e.get(r);
      let n = estimateTokenCount(...t);
      e.set(r, n);
      return n;
    });
export {
  splitLines,
  MAX_TEXT_RANGE_LINES,
  MAX_TEXT_RANGE_CHARACTERS,
  extractTextRange,
};
export { estimateTokenCountMemoized, estimateTokenCount };
