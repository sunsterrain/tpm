import {
  LIMIT_TIME_UNIT,
  LIMIT_RULE_TYPE,
  LIMIT_CHECK_IN,
} from "../account/UsageLimitUtilities.ts";
import { characterAvatarPaths } from "./agents.ts";
import { TRAINING_DATA_ACCESSIBILITY } from "../knowledge/knowledgeSources.ts";

export const nameUserGroupTags = ({
  tags,
  orgUserGroups,
}: {
  tags: string[];
  orgUserGroups: any[] | undefined;
}) =>
  (tags || []).map((tag: string) => {
    const options =
      typeof tag == "string"
        ? {
            id: tag,
          }
        : tag;
    return {
      ...options,
      name:
        orgUserGroups?.find((orgUserGroup) => orgUserGroup.id === options.id)?.title ||
        "(Deleted Group)",
    };
  });

export const isRuleMissingUserTags = (limit: any) =>
  limit.appliedRule !== "all" && !limit.userTags?.length;

export const resetEmptyExcludeRule = (limit: any) =>
  limit.appliedRule !== "exclude" || limit.userTags?.length
    ? limit
    : {
        ...limit,
        appliedRule: "all",
      };

export const limitTimeUnits = [LIMIT_TIME_UNIT.HOUR, LIMIT_TIME_UNIT.DAY, LIMIT_TIME_UNIT.MONTH];

export const limitRuleTypeOptions = [
  {
    limitBy: LIMIT_RULE_TYPE.MESSAGES_BY_TIME,
    limitCheckIn: LIMIT_CHECK_IN.PERIOD,
    label: {
      id: "gHFvtg" /* messages */,
    },
    defaultQuantity: 25,
    defaultTimeValue: 3,
  },
  {
    limitBy: LIMIT_RULE_TYPE.TOKENS_BY_TIME,
    limitCheckIn: LIMIT_CHECK_IN.PERIOD,
    label: {
      id: "WOr-hW" /* tokens */,
    },
    defaultQuantity: 10_000,
    defaultTimeValue: 1,
  },
  {
    limitBy: LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE_AND_TIME,
    limitCheckIn: LIMIT_CHECK_IN.PERIOD,
    label: {
      id: "87RRXI" /* characters */,
    },
    defaultQuantity: 20_000,
    defaultTimeValue: 1,
  },
  {
    limitBy: LIMIT_RULE_TYPE.CHARACTERS_BY_MESSAGE,
    limitCheckIn: LIMIT_CHECK_IN.EVERYTIME,
    label: {
      id: "ef61Lo" /* characters per message */,
    },
    defaultQuantity: 4000,
    defaultTimeValue: 1,
  },
];

export const ADD_NEW_LIMIT_GROUP_OPTION = "ADD_NEW_LIMIT_GROUP_OPTION";
export function pickRandomAvatarUrl() {
  const avatarPath = characterAvatarPaths[Math.floor(Math.random() * characterAvatarPaths.length)];
  return avatarPath && avatarPath.startsWith("/assets/ai-characters")
    ? window.location.origin + avatarPath
    : avatarPath;
}

export const emptyAgentDefaults = {
  title: "",
  pinned: false,
  temporaryChatByDefault: false,
  avatarURL: "",
  description: "",
  categories: [],
  instruction: "",
  overrideSystemInstruction: false,
  trainingExamples: [],
  conversationStarters: [],
  welcomeMessage: "",
  userTags: [],
  isExcludedForUserTags: false,
  defaultModel: null,
  isEnforceDefaultModel: false,
  trainingDataAcessibility: TRAINING_DATA_ACCESSIBILITY.NONE,
  trainingDataTags: [],
  isEnforceAssignedPlugins: false,
  assignedPlugins: {},
  isEnforceSpeechSettings: false,
  speechSettings: undefined,
  dynamicContextEndpoints: [],
  isEnforceModelParameters: false,
  appliedLimits: [],
  trainingFiles: [],
};
