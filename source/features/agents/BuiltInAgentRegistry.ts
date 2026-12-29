import type { Agent } from "../../shared/types";
import GeneralPurposeAgents from "./catalog/GeneralPurposeAgents.ts";
import LanguageLearningAgents from "./catalog/LanguageLearningAgents.ts";
import FictionalCharacterAgents from "./catalog/FictionalCharacterAgents.ts";
import CelebrityAgents from "./catalog/CelebrityAgents.ts";
import HistoricalFigureAgents from "./catalog/HistoricalFigureAgents.ts";
import HumanResourcesAgents from "./catalog/HumanResourcesAgents.ts";
import MarketingAgents from "./catalog/MarketingAgents.ts";
import LegalAgents from "./catalog/LegalAgents.ts";
import SalesAgents from "./catalog/SalesAgents.ts";
import TechnologyAgents from "./catalog/TechnologyAgents.ts";
import CustomerSupportAgents from "./catalog/CustomerSupportAgents.ts";
import FinanceAndAccountingAgents from "./catalog/FinanceAndAccountingAgents.ts";
import DesignAgents from "./catalog/DesignAgents.ts";
import LifestyleAndWellnessAgents from "./catalog/LifestyleAndWellnessAgents.ts";
import { getIndividualAppBaseUrl } from "../../services/browser/RuntimeEnvironment.ts";

const withAppAvatarURL = (character: Agent) => ({
  ...character,
  avatarURL: character.avatarURL!.replace("https://www.typingmind.com", getIndividualAppBaseUrl()),
});

export const AGENT_CATEGORY_ORDER = [
  "Tech",
  "Design",
  "Marketing",
  "Sales",
  "Finance and Accounting",
  "Legal",
  "Customer Support",
  "Human Resources",
  "Language Learning",
  "Entertainment",
];

export const UNCATEGORIZED_CATEGORY = "Uncategorized";
export const getBuiltInAgents = () =>
  [
    ...HumanResourcesAgents,
    ...MarketingAgents,
    ...LegalAgents,
    ...SalesAgents,
    ...TechnologyAgents,
    ...CustomerSupportAgents,
    ...FinanceAndAccountingAgents,
    ...DesignAgents,
    ...FictionalCharacterAgents,
    ...CelebrityAgents,
    ...HistoricalFigureAgents,
    ...LanguageLearningAgents,
    ...LifestyleAndWellnessAgents,
    ...GeneralPurposeAgents,
  ]
    .map(withAppAvatarURL)
    .map((item) => ({
      ...item,
      type: "system",
    }));

export const filterAgentsBySearch = (items: Agent[] | Record<string, any>[], text: string) =>
  (text === ""
    ? items
    : items.filter(
        (item) =>
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      )
  ).filter(
    (item, index: number, list: any) =>
      index === list.findIndex((agent: Agent) => agent.id === item.id),
  );

export const sortAgentCategories = (items: any, agentCategories: any) =>
  [...items].sort((left, right) => {
    const index = AGENT_CATEGORY_ORDER.indexOf(left.title);
    const rightIndex = AGENT_CATEGORY_ORDER.indexOf(right.title);
    if (index === -1 && rightIndex === -1) {
      return left.title.localeCompare(right.title);
    }
    if (index === -1) return -1;
    if (rightIndex === -1) return 1;
    return index - rightIndex;
  });

export const sortAgents = (agentsToSort: any, characterListSortBy: string | number | string[]) =>
  [...(agentsToSort || [])].sort((left, right) => {
    if (characterListSortBy === "title") return left.title.localeCompare(right.title);
    if (characterListSortBy === "createdAt")
      return Number(new Date(right.createdAt)) - Number(new Date(left.createdAt));
    if (characterListSortBy === "lastUsedAt")
      return Number(new Date(right.lastUsedAt)) - Number(new Date(left.lastUsedAt));
    return 0;
  });
