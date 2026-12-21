import { b, y, _, w, S, x, v } from "../ContextWindowTruncation.jsx";
export const handleTextStart = ({
  text,
  start,
  end
}) => {
  let u = 0,
    c = null,
    d = 0,
    p = !0,
    m = () => {
      c && (u += c === b && p ? Math.ceil(d / 8) : (({
        segmentClass,
        length
      }) => {
        switch (segmentClass) {
          case y:
            return Math.ceil(length / 3);
          case _:
            return Math.max(1, length / 4);
          case b:
            return Math.ceil(length / 2);
          case w:
            return +(1 !== length);
          case S:
            return 1;
          case x:
            return length;
          default:
            return length / 2;
        }
      })({
        segmentClass: c,
        length: d
      }));
    };
  for (let u = start; u < end; u++) {
    let s = text.charCodeAt(u),
      l = v(s);
    if (l === c) {
      d++, p = p && s === text.charCodeAt(u - 1);
      continue;
    }
    m(), c = l, d = 1, p = !0;
  }
  return m(), u;
};
