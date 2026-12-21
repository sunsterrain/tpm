let isToolMessage = (o) => o?.role === "tool" || o?.role === "function";
let l = (o) => "system" === o.role || "training-message" === o.type;
let u = (o) =>
  (o?.role === "assistant" &&
    (o.tool_calls?.length > 0 || !!o.function_call)) ||
  isToolMessage(o);
let getTextParts = (o) =>
  "string" == typeof o.content
    ? [
        {
          text: o.content,
        },
      ]
    : Array.isArray(o.content)
      ? o.content
          .map((o, s) => ({
            block: o,
            blockIndex: s,
          }))
          .filter(({ block }) => block?.type === "text")
          .map(({ block, blockIndex }) => ({
            text: String(block.text ?? ""),
            blockIndex,
          }))
      : [];
import "./ContextWindowTruncationParts/handleMessageSlots.jsx";
import { handleUnitMessagesUnitTokens } from "./ContextWindowTruncationParts/handleUnitMessagesUnitTokens.jsx";
let m = (o) => {
  let { tokenBudget, countUnitTokens } = o,
    u = handleUnitMessagesUnitTokens({
      ...o,
      keepsShortTexts: true,
    }),
    c = countUnitTokens(u);
  if (c <= tokenBudget) return u;
  let d = handleUnitMessagesUnitTokens({
    ...o,
    keepsShortTexts: false,
  });
  return countUnitTokens(d) < c ? d : u;
};
let h = (o) => o >= 48 && o <= 57;
let g = (o) => (o >= 65 && o <= 90) || (o >= 97 && o <= 122);
let f = (o) =>
  h(o) || g(o) || 43 === o || 47 === o || 61 === o || 45 === o || 95 === o;
let CHAR_DIGIT = "digit";
let _ = "letter";
let CHAR_SYMBOL = "symbol";
let CHAR_SPACE = "space";
let CHAR_NEWLINE = "newline";
let TOKEN_PER_CHARACTER = "tokenPerCharacter";
let classifyCharCode = (o) =>
  h(o)
    ? CHAR_DIGIT
    : g(o)
      ? _
      : 10 === o || 13 === o
        ? CHAR_NEWLINE
        : o <= 32
          ? CHAR_SPACE
          : o < 128
            ? CHAR_SYMBOL
            : (o >= 3584 && o <= 3711) ||
                (o >= 4352 && o <= 4607) ||
                (o >= 11904 && o <= 40959) ||
                (o >= 43360 && o <= 43391) ||
                (o >= 44032 && o <= 55215) ||
                (o >= 55296 && o <= 57343) ||
                (o >= 63744 && o <= 64255) ||
                (o >= 65072 && o <= 65103) ||
                (o >= 65280 && o <= 65519)
              ? TOKEN_PER_CHARACTER
              : "otherScript";
import { handleTextStart } from "./ContextWindowTruncationParts/handleTextStart.jsx";
const reserveContextHeadroom = (o) => {
  let s = Math.min(0.15 * o, 2e3);
  return o - s;
};
const truncateMessagesToContext = ({
  messages,
  contextLimit = 0,
  allowedContextLength,
  dependencies: {
    getEstimatedTokens,
    getUncachedEstimatedTokens = getEstimatedTokens,
    getTextContent,
  },
} = {}) => {
  let b;
  if (!messages || !messages.length)
    return {
      skipped: 0,
      contextMessages: [],
    };
  let w = new Set(messages),
    S = ({ text, isCutCandidate }) =>
      "string" == typeof text && text
        ? Math.max(
            (isCutCandidate ? getUncachedEstimatedTokens : getEstimatedTokens)(
              text,
            ),
            ((o) => {
              let s = 0,
                l = 0,
                u = -1,
                c = false,
                d = false,
                p = (p) => {
                  let m = p - u;
                  if (m >= 32 && c && d) {
                    s += handleTextStart({
                      text: o,
                      start: l,
                      end: u,
                    });
                    s += m / 1.4;
                    l = p;
                  }
                  u = -1;
                  c = false;
                  d = false;
                };
              for (let s = 0; s < o.length; s++) {
                let l = o.charCodeAt(s);
                if (f(l)) {
                  -1 === u && (u = s);
                  c = c || h(l);
                  d = d || g(l);
                } else -1 !== u && p(s);
              }
              -1 !== u && p(o.length);
              return Math.ceil(
                (s += handleTextStart({
                  text: o,
                  start: l,
                  end: o.length,
                })),
              );
            })(text),
          )
        : 0,
    x = new WeakMap(),
    v = (o) => {
      x.has(o) ||
        x.set(
          o,
          S({
            text: getTextContent(o.content),
            isCutCandidate: !w.has(o),
          }) +
            S({
              text: [
                ...(o.tool_calls || []).map((o) => o?.function?.arguments),
                o.function_call?.arguments,
              ]
                .filter((o) => "string" == typeof o)
                .join("\n"),
              isCutCandidate: false,
            }),
        );
      return x.get(o);
    },
    A = (o) => o.reduce((o, s) => o + v(s), 0),
    k =
      ((b = []),
      messages.forEach((o) => {
        let l = b[b.length - 1];
        isToolMessage(o) && l && u(l.messages[0])
          ? l.messages.push(o)
          : b.push({
              messages: [o],
            });
      }),
      b),
    I = k[k.length - 1],
    C = messages.length - I.messages.length,
    T = (s) => {
      for (let u = s - 1; u >= 0; u--)
        if ("user" === messages[u].role && !l(messages[u])) return messages[u];
      return null;
    },
    messages2 = I.messages,
    D = null,
    O = false;
  if (u(I.messages[0])) {
    let s = A(messages.filter(l)),
      c = T(C);
    D = c;
    let p = A(messages2),
      h = c ? v(c) : 0;
    if (s + h + p > allowedContextLength) {
      if (c) {
        let o = m({
            unitMessages: messages2,
            tokenBudget: 0,
            shouldCutMessage: u,
            countUnitTokens: A,
          }),
          l = allowedContextLength - s - A(o);
        h > l &&
          (D = m({
            unitMessages: [c],
            unitTokens: h,
            tokenBudget: l,
            shouldCutMessage: () => true,
            countUnitTokens: A,
          })[0]);
      }
      messages2 = m({
        unitMessages: messages2,
        unitTokens: p,
        tokenBudget: allowedContextLength - s - (D ? v(D) : 0),
        shouldCutMessage: u,
        countUnitTokens: A,
      });
      O = true;
    }
  }
  let R = [...messages2],
    M = A(messages2);
  O && (R = [...messages.slice(0, C).filter(l), ...messages2]);
  let U = C,
    N = O ? -1 : k.length - 2;
  for (let u = N; u >= 0; u--) {
    let c = k[u];
    U -= c.messages.length;
    if ((M += A(c.messages)) > allowedContextLength) {
      let u = U + c.messages.length - 1;
      for (let s = u; s >= 0; s--) l(messages[s]) && R.unshift(messages[s]);
      if ("assistant" === R[0].role || isToolMessage(R[0])) {
        let o = messages2[0];
        for (; R.length && R[0] !== o && R[0]?.role !== "user"; ) R.shift();
      }
      break;
    }
    R.unshift(...c.messages);
  }
  if (contextLimit > 0) {
    let o = R.filter((o) => "system" === o.role).length,
      l = R.slice(o),
      u = Math.max(0, l.length - contextLimit);
    for (; u > 0 && isToolMessage(l[u]); ) u--;
    R = [...R.slice(0, o), ...l.slice(u)];
  }
  let $ = () => R.findIndex((o) => !l(o)),
    B = messages2[0],
    L = R[$()];
  if (u(L)) {
    let l = messages.indexOf(L),
      c = T(-1 === l ? C : l);
    if (c) {
      let o = v(c),
        l = A(R),
        p = () => l + o > allowedContextLength,
        m = () => {
          let o = $(),
            u = 1;
          for (; isToolMessage(R[o + u]); ) u++;
          let c = R.splice(o, u);
          l -= A(c);
        },
        h = false,
        g = R[$()];
      for (; g !== B; ) {
        let o = u(g) && p(),
          s = h && g?.role === "assistant" && !u(g);
        if (!o && !s) break;
        m();
        h = true;
        g = R[$()];
      }
      g === B && D ? R.splice($(), 0, D) : u(g) && !p() && R.splice($(), 0, c);
    }
  }
  return {
    skipped: Math.max(0, messages.length - R.length),
    contextMessages: R,
  };
};
let A = [": OPENROUTER PROCESSING"];
const ContextWindowTruncation = (o, s, l, u) => {
  let c;
  if (s.trim())
    try {
      if (A.includes(s.trim())) return;
      if ((c = JSON.parse(s)).error) {
        let o = "";
        o =
          "server_error" === c.error.type
            ? "OpenAI is currently experiencing a server error. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              c.error.message
            : `Sorry, the provider of this model has rejected your request (Message: ${c.error.message || "(Unknown)"}). Please try again or contact support.`;
        u(Error(o));
        return;
      }
      let d = c?.usage;
      if (d)
        for (let s in d) {
          o.usage = o.usage || {};
          o.usage[s] = c.usage[s];
        }
      c?.citations && (o.citations = c?.citations);
      if (!c.choices || !c.choices.length) return;
      let p = c?.choices?.[0]?.delta;
      if (!("string" != typeof p.reasoning || p.reasoning_content)) {
        p.reasoning_content = p.reasoning;
        delete p.reasoning;
      }
      if (p?.annotations) {
        o.citations = [...(o.citations || []), ...p.annotations];
        delete p.annotations;
      }
      if (Array.isArray(p.images)) {
        o.images = o.images || [];
        let s = [];
        for (let l of p.images) {
          let u = l?.image_url?.url;
          if (
            !(
              l &&
              !("index" in l) &&
              "string" == typeof u &&
              u.startsWith("data:")
            )
          ) {
            s.push(l);
            continue;
          }
          o.images.some((o) => o?.image_url?.url === u) || o.images.push(l);
        }
        s.length ? (p.images = s) : delete p.images;
      }
      for (let s in ("reasoning_content" in p &&
        null === p.reasoning_content &&
        ("<think>" === p.content
          ? ((o.reasoning_tag_convert_start = Date.now()), (p.content = ""))
          : "</think>" === p.content
            ? ((o.reasoning_tag_convert_finish = Date.now()), (p.content = ""))
            : o.reasoning_tag_convert_start &&
              !o.reasoning_tag_convert_finish &&
              ((p.reasoning_content = p.content), (p.content = ""))),
      p.content &&
        "string" == typeof p.content &&
        ("<think>\n" === p.content || "<think>" === p.content
          ? ((o.thinking_tag_start = Date.now()), (p.content = ""))
          : /^\n*<\/think>\n*$/.test(p.content)
            ? ((o.thinking_tag_finish = Date.now()), (p.content = ""))
            : o.thinking_tag_start &&
              !o.thinking_tag_finish &&
              ((p.reasoning_content = p.content), (p.content = ""))),
      p.reasoning_content &&
        !o._reasoning_start &&
        (o._reasoning_start = Date.now()),
      (p.content || p.tool_calls) &&
        o.reasoning_content &&
        !o._reasoning_finish &&
        (o._reasoning_finish = Date.now()),
      p))
        !(function o({ target, key, value, ignoreKeysIfExist = [] }) {
          if (
            (!ignoreKeysIfExist.includes(key) || !target[key]) &&
            null !== value
          )
            if ("string" == typeof value) {
              if ("content" === key && Array.isArray(target.content)) {
                let o = target.content.findLast((o) => "text" === o.type);
                if (!o) {
                  o = {
                    type: "text",
                    text: "",
                  };
                  target.content.push(o);
                }
                o.text = (o.text || "") + (value || "");
              } else target[key] = (target[key] || "") + (value || "");
            } else if (Array.isArray(value))
              for (let d in ((target[key] = target[key] || []), value)) {
                let p = value[d],
                  index = p.index;
                for (
                  ("object" == typeof p && ("index" in p)) ||
                  (console.warn('Property "index" is missing in array item', p),
                  (index = Number(d)));
                  p?.type &&
                  target[key][index]?.type &&
                  target[key][index].type !== p.type;

                )
                  index += 1;
                o({
                  target: target[key],
                  key: index,
                  value: p,
                  ignoreKeysIfExist,
                });
              }
            else if ("object" == typeof value)
              for (let d in ((target[key] = target[key] || {}), value))
                o({
                  target: target[key],
                  key: d,
                  value: value[d],
                  ignoreKeysIfExist,
                });
            else target[key] = value;
        })({
          target: o,
          key: s,
          value: p[s],
          ignoreKeysIfExist: ["role", "id", "type", "format", "name"],
        });
      if (l) {
        o?.tool_calls?.length === 0 && o.content && delete o.tool_calls;
        l(o);
      }
      return c.choices[0]?.finish_reason || c.choices[0]?.finish;
    } catch (error) {
      console.error("stream error", error);
    }
};
function mergeAdjacentTextParts(
  o,
  s = `

`,
) {
  if (!o || !Array.isArray(o)) return o;
  let l = [],
    u = null;
  for (let c of o)
    if ("text" === c.type) {
      if (u) {
        let text = u.text,
          text2 = c.text;
        Object.assign(u, c);
        "string" == typeof text2 && "" !== text2.trim()
          ? (u.text = text + s + text2)
          : (u.text = text);
      } else {
        u = c;
        l.push(u);
      }
    } else {
      u = null;
      l.push(c);
    }
  return l;
}
function joinTextParts(o, s = "\n\n") {
  if (!o || !Array.isArray(o)) return o;
  let l = o.findIndex((o) => "text" === o.type),
    u = o
      .filter((o) => "text" === o.type)
      .filter((o) => "string" == typeof o.text && "" !== o.text.trim())
      .map((o) => o.text)
      .join(s),
    c = [...o.filter((o) => "text" !== o.type)];
  l >= 0 &&
    u &&
    c.splice(l, 0, {
      type: "text",
      text: u,
    });
  return c;
}
export {
  getTextParts,
  isToolMessage,
  CHAR_SYMBOL,
  CHAR_DIGIT,
  _,
  CHAR_SPACE,
  CHAR_NEWLINE,
  TOKEN_PER_CHARACTER,
  classifyCharCode,
};
export { truncateMessagesToContext, reserveContextHeadroom };
export { ContextWindowTruncation };
export { mergeAdjacentTextParts, joinTextParts };
