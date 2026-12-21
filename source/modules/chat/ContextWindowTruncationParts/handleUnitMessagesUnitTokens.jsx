import { getTextParts } from "../ContextWindowTruncation.jsx";
import { handleMessageSlots } from "./handleMessageSlots.jsx";
export const handleUnitMessagesUnitTokens = ({
  unitMessages,
  unitTokens,
  tokenBudget,
  shouldCutMessage,
  countUnitTokens,
  keepsShortTexts,
}) => {
  let h = unitMessages.map((o) => {
      if (!shouldCutMessage(o)) return [];
      let s = getTextParts(o).filter(
        (o) => !keepsShortTexts || o.text.length > 256,
      );
      return s.length &&
        countUnitTokens([
          handleMessageSlots({
            message: o,
            slots: s,
            keptLengths: s.map(() => 0),
          }),
        ]) < countUnitTokens([o])
        ? s
        : [];
    }),
    g = h.flat().map((o) => o.text.length),
    f = g.reduce((o, s) => o + s, 0);
  if (0 === f) return unitMessages;
  let y = (s) => {
    let l = (({ lengths, totalBudget }) => {
        let l = Array(lengths.length),
          u = totalBudget,
          c = lengths.map((o, s) => s).sort((s, l) => lengths[s] - lengths[l]);
        c.forEach((s, d) => {
          let p = Math.floor(u / (c.length - d)),
            m = Math.min(lengths[s], p);
          l[s] = m;
          u -= m;
        });
        return l;
      })({
        lengths: g,
        totalBudget: s,
      }),
      u = 0;
    return unitMessages.map((o, s) => {
      let c = h[s];
      if (!c.length) return o;
      let m = c.map((o) => {
          let s = (({ text, maxCharacters }) => {
            if (text.length <= maxCharacters) return text.length;
            let l = Math.max(0, maxCharacters),
              u = text.charCodeAt(l - 1);
            return l > 0 && u >= 55296 && u <= 56319 ? l - 1 : l;
          })({
            text: o.text,
            maxCharacters: l[u],
          });
          u++;
          return s;
        }),
        g = handleMessageSlots({
          message: o,
          slots: c,
          keptLengths: m,
        });
      return countUnitTokens([g]) < countUnitTokens([o]) ? g : o;
    });
  };
  if (tokenBudget <= 0) return y(0);
  let _ = y(0),
    b = countUnitTokens(_),
    w = tokenBudget - b;
  if (w <= 0) return _;
  let S = f,
    x = unitMessages,
    v = unitTokens ?? countUnitTokens(x);
  for (let o = 0; o < 8; o++) {
    if (v <= tokenBudget || 0 === S) return x;
    v = countUnitTokens(
      (x = y(
        (S = Math.max(
          0,
          Math.min(
            S - 1,
            Math.floor((w / Math.max(1, v - b)) * S * (o < 4 ? 0.95 : 0.8)),
          ),
        )),
      )),
    );
  }
  return v <= tokenBudget ? x : _;
};
