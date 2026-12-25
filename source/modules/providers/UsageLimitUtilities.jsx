import "../state/RuntimeEnvironment.jsx";
import { v4 as uuidv4 } from "uuid";
const UsageLimitUtilities_w = 1e10;
const REFERRAL_FRIENDS_PURCHASED_THRESHOLD = 3;
const TWO_WEEKS_MS = 12096e5;
function roundToBillions(amount) {
  return amount ? Math.round((amount / 1e9) * 100) / 100 : 0;
}
function maskEmail(text) {
  if (typeof text != "string" || !text.includes("@")) return text;
  const [localPart, domain] = text.split("@");
  return localPart.length <= 2
    ? `${localPart[0] || "*"}***@${domain}`
    : `${localPart.slice(0, 2)}***@${domain}`;
}
const LIMIT_RULE_TYPE = {
  MESSAGES_BY_TIME: "messagesByTime",
  CHARACTERS_BY_MESSAGE: "charactersByMessage",
  CHARACTERS_BY_MESSAGE_AND_TIME: "charactersByMessageAndTime",
  TOKENS_BY_TIME: "tokensByTime",
};
LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME;
LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE;
LIMIT_RULE_TYPE.MESSAGES_BY_TIME;
LIMIT_RULE_TYPE.TOKENS_BY_TIME;
const isNamedLimitGroup = (limitGroup) => !!limitGroup?.name;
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
      (limitGroup) =>
        isNamedLimitGroup(limitGroup) ||
        limitGroup.id === limit.limitGroupID ||
        limitGroup.id === limit.id,
    )
    .map((limitGroup) => ({
      value: limitGroup.id,
      label:
        limitGroup.name ||
        i18n._({
          id: "PDJ-fA" /* Custom rules */,
        }),
    }));
const getNextRulesetName = (items) => {
  const mapped = items
    .filter(isNamedLimitGroup)
    .map((item) => item.name.trim().toLowerCase());
  let amount = mapped.length + 1;
  for (; mapped.includes(`ruleset ${amount}`); ) amount += 1;
  return `Ruleset ${amount}`;
};
const normalizeRuleNumbers = (items) =>
  items.map((item) => ({
    ...item,
    timeValue: item.timeValue && Number(item.timeValue),
    quantity: Number(item.quantity),
  }));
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
export { normalizeRuleNumbers };
