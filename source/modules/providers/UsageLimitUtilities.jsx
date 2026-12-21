import "../state/RuntimeEnvironment.jsx";
import { UuidUtilities_f2 } from "../state/UuidUtilities.jsx";
let UsageLimitUtilitiesSection1;
const UsageLimitUtilities_w = 1e10;
const UsageLimitUtilities_V = 3;
const UsageLimitUtilities_k = 12096e5;
function UsageLimitUtilities_m(e) {
  return e ? Math.round(e / 1e9 * 100) / 100 : 0;
}
function UsageLimitUtilities_W(e) {
  if ("string" != typeof e || !e.includes("@")) return e;
  let [t, r] = e.split("@");
  return t.length <= 2 ? `${t[0] || "*"}***@${r}` : `${t.slice(0, 2)}***@${r}`;
}
let r = {
  MESSAGES_BY_TIME: "messagesByTime",
  CHARACTERS_BY_MESSAGE: "charactersByMessage",
  CHARACTERS_BY_MESSAGE_AND_TIME: "charactersByMessageAndTime",
  TOKENS_BY_TIME: "tokensByTime"
};
r.CHARACTERS_BY_MESSAGE_AND_TIME, r.CHARACTERS_BY_MESSAGE, r.MESSAGES_BY_TIME, r.TOKENS_BY_TIME;
let i = e => !!e?.name;
const UsageLimitUtilities_o = {
  PERIOD: "period",
  EVERYTIME: "everytime"
};
const UsageLimitUtilities_p = {
  CHARACTER: "character",
  MODEL: "model",
  USER: "user",
  ORG: "org",
  PLUGIN: "plugin"
};
const UsageLimitUtilities_N = {
  HOUR: "hour",
  DAY: "day",
  MONTH: "month"
};
const UsageLimitUtilities_$ = class e extends Error {
  constructor() {
    super("You have reached the limit of this chat. Please try again later.");
  }
};
const UsageLimitUtilities_P = {
  hour: 24,
  day: 31,
  month: 12
};
const UsageLimitUtilities_V2 = ({
  quantity,
  timeUnit,
  timeValue,
  limitBy,
  limitCheckIn
}) => ({
  id: UuidUtilities_f2(),
  limitBy,
  limitCheckIn,
  quantity,
  timeValue,
  timeUnit
});
const UsageLimitUtilities_A = ({
  limitGroups,
  limit,
  i18n
}) => limitGroups.filter(e => i(e) || e.id === limit.limitGroupID || e.id === limit.id).map(e => ({
  value: e.id,
  label: e.name || i18n._({
    id: "PDJ-fA"
  })
}));
const UsageLimitUtilities_k2 = e => {
  let t = e.filter(i).map(e => e.name.trim().toLowerCase()),
    r = t.length + 1;
  for (; t.includes(`ruleset ${r}`);) r += 1;
  return `Ruleset ${r}`;
};
const UsageLimitUtilities_s = e => e.map(e => ({
  ...e,
  timeValue: e.timeValue && Number(e.timeValue),
  quantity: Number(e.quantity)
}));
UsageLimitUtilitiesSection1 = {
  W: r,
  o: UsageLimitUtilities_o,
  p: UsageLimitUtilities_p,
  N: UsageLimitUtilities_N,
  $: UsageLimitUtilities_$,
  P: UsageLimitUtilities_P,
  V: UsageLimitUtilities_V2,
  A: UsageLimitUtilities_A,
  k: UsageLimitUtilities_k2,
  Q: i,
  s: UsageLimitUtilities_s
};
export { UsageLimitUtilitiesSection1 };
export { UsageLimitUtilities_m, UsageLimitUtilities_w, UsageLimitUtilities_V, UsageLimitUtilities_k };
export { UsageLimitUtilities_N, r as W, UsageLimitUtilities_o, i as Q, UsageLimitUtilities_k2, UsageLimitUtilities_A, UsageLimitUtilities_P, UsageLimitUtilities_V2, UsageLimitUtilities_p, UsageLimitUtilities_$ };
