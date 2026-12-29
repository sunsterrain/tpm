import type { LimitGroup } from "../../shared/types";
import type { I18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";

export const REFERRAL_BONUS_CAP_TOKENS = 10_000_000_000;
export const REFERRAL_FRIENDS_PURCHASED_THRESHOLD = 3;
export const TWO_WEEKS_MS = 1_209_600_000;
export function roundToBillions(amount: number) {
  return amount ? Math.round((amount / 1_000_000_000) * 100) / 100 : 0;
}

function maskEmail(text: string) {
  if (typeof text != "string" || !text.includes("@")) return text;
  const [localPart, domain] = text.split("@");
  return localPart.length <= 2
    ? `${localPart[0] || "*"}***@${domain}`
    : `${localPart.slice(0, 2)}***@${domain}`;
}

export const LIMIT_RULE_TYPE = {
  MESSAGES_BY_TIME: "messagesByTime",
  CHARACTERS_BY_MESSAGE: "charactersByMessage",
  CHARACTERS_BY_MESSAGE_AND_TIME: "charactersByMessageAndTime",
  TOKENS_BY_TIME: "tokensByTime",
};

LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME;
LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE;
LIMIT_RULE_TYPE.MESSAGES_BY_TIME;
LIMIT_RULE_TYPE.TOKENS_BY_TIME;
export const isNamedLimitGroup = (limitGroup: LimitGroup) => !!limitGroup?.name;
export const LIMIT_CHECK_IN = {
  PERIOD: "period",
  EVERYTIME: "everytime",
};

export const LIMIT_BY = {
  CHARACTER: "character",
  MODEL: "model",
  USER: "user",
  ORG: "org",
  PLUGIN: "plugin",
};

export const LIMIT_TIME_UNIT = {
  HOUR: "hour",
  DAY: "day",
  MONTH: "month",
};

export const UsageLimitReachedError = class UsageLimitReachedError extends Error {
  constructor() {
    super("You have reached the limit of this chat. Please try again later.");
  }
};

export const MAX_TIME_VALUE_BY_UNIT: Record<string, any> = {
  hour: 24,
  day: 31,
  month: 12,
};

export const createLimitRule = ({
  quantity,
  timeUnit,
  timeValue,
  limitBy,
  limitCheckIn,
}: {
  quantity: number;
  timeUnit: string;
  timeValue: number;
  limitBy: string;
  limitCheckIn: string;
}) => ({
  id: uuidv4(),
  limitBy,
  limitCheckIn,
  quantity,
  timeValue,
  timeUnit,
});

export const buildLimitGroupOptions = ({
  limitGroups,
  limit,
  i18n,
}: {
  limitGroups: LimitGroup[];
  limit: any;
  i18n: I18n;
}) =>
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

export const getNextRulesetName = (items: any[]) => {
  const existingNames = items
    .filter(isNamedLimitGroup)
    .map((item) => item.name.trim().toLowerCase());
  let suffixNumber = existingNames.length + 1;
  while (existingNames.includes(`ruleset ${suffixNumber}`)) suffixNumber += 1;
  return `Ruleset ${suffixNumber}`;
};

export const normalizeRuleNumbers = (items: any[]) =>
  items.map((item) => ({
    ...item,
    timeValue: item.timeValue && Number(item.timeValue),
    quantity: Number(item.quantity),
  }));
