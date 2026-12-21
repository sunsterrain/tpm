import "../state/RuntimeEnvironment.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
let UsageLimitUtilitiesSection1;
const UsageLimitUtilities_w = 1e10;
const REFERRAL_FRIENDS_PURCHASED_THRESHOLD = 3;
const TWO_WEEKS_MS = 12096e5;
function roundToBillions(e) {
  return e ? Math.round((e / 1e9) * 100) / 100 : 0;
}
function maskEmail(e) {
  if ("string" != typeof e || !e.includes("@")) return e;
  let [t, r] = e.split("@");
  return t.length <= 2 ? `${t[0] || "*"}***@${r}` : `${t.slice(0, 2)}***@${r}`;
}
let LIMIT_RULE_TYPE = {
  MESSAGES_BY_TIME: "messagesByTime",
  CHARACTERS_BY_MESSAGE: "charactersByMessage",
  CHARACTERS_BY_MESSAGE_AND_TIME: "charactersByMessageAndTime",
  TOKENS_BY_TIME: "tokensByTime",
};
LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME;
LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE;
LIMIT_RULE_TYPE.MESSAGES_BY_TIME;
LIMIT_RULE_TYPE.TOKENS_BY_TIME;
let isNamedLimitGroup = (e) => !!e?.name;
const LIMIT_CHECK_IN = {
  PERIOD: "period",
  EVERYTIME: "everytime",
};
const LIMIT_BY = {
  CHARACTER: "character",
  MODEL: "model",
  USER: "user",
  ORG: "org",
  PLUGIN: "plugin",
};
const LIMIT_TIME_UNIT = {
  HOUR: "hour",
  DAY: "day",
  MONTH: "month",
};
const UsageLimitReachedError = class e extends Error {
  constructor() {
    super("You have reached the limit of this chat. Please try again later.");
  }
};
const MAX_TIME_VALUE_BY_UNIT = {
  hour: 24,
  day: 31,
  month: 12,
};
const createLimitRule = ({
  quantity,
  timeUnit,
  timeValue,
  limitBy,
  limitCheckIn,
}) => ({
  id: uuidv4(),
  limitBy,
  limitCheckIn,
  quantity,
  timeValue,
  timeUnit,
});
const buildLimitGroupOptions = ({ limitGroups, limit, i18n }) =>
  limitGroups
    .filter(
      (e) =>
        isNamedLimitGroup(e) ||
        e.id === limit.limitGroupID ||
        e.id === limit.id,
    )
    .map((e) => ({
      value: e.id,
      label:
        e.name ||
        i18n._({
          id: "PDJ-fA",
        }),
    }));
const getNextRulesetName = (e) => {
  let t = e.filter(isNamedLimitGroup).map((e) => e.name.trim().toLowerCase()),
    r = t.length + 1;
  for (; t.includes(`ruleset ${r}`); ) r += 1;
  return `Ruleset ${r}`;
};
const normalizeRuleNumbers = (e) =>
  e.map((e) => ({
    ...e,
    timeValue: e.timeValue && Number(e.timeValue),
    quantity: Number(e.quantity),
  }));
UsageLimitUtilitiesSection1 = {
  W: LIMIT_RULE_TYPE,
  o: LIMIT_CHECK_IN,
  p: LIMIT_BY,
  N: LIMIT_TIME_UNIT,
  $: UsageLimitReachedError,
  P: MAX_TIME_VALUE_BY_UNIT,
  V: createLimitRule,
  A: buildLimitGroupOptions,
  k: getNextRulesetName,
  Q: isNamedLimitGroup,
  s: normalizeRuleNumbers,
};
export { UsageLimitUtilitiesSection1 };
export {
  roundToBillions,
  UsageLimitUtilities_w,
  REFERRAL_FRIENDS_PURCHASED_THRESHOLD,
  TWO_WEEKS_MS,
};
export {
  LIMIT_TIME_UNIT,
  LIMIT_RULE_TYPE,
  LIMIT_CHECK_IN,
  isNamedLimitGroup,
  getNextRulesetName,
  buildLimitGroupOptions,
  MAX_TIME_VALUE_BY_UNIT,
  createLimitRule,
  LIMIT_BY,
  UsageLimitReachedError,
};
