import GeneralPurposeAgents from "./catalog/GeneralPurposeAgents.js";
import LanguageLearningAgents from "./catalog/LanguageLearningAgents.js";
import FictionalCharacterAgents from "./catalog/FictionalCharacterAgents.js";
import CelebrityAgents from "./catalog/CelebrityAgents.js";
import HistoricalFigureAgents from "./catalog/HistoricalFigureAgents.js";
import HumanResourcesAgents from "./catalog/HumanResourcesAgents.js";
import MarketingAgents from "./catalog/MarketingAgents.js";
import LegalAgents from "./catalog/LegalAgents.js";
import SalesAgents from "./catalog/SalesAgents.js";
import TechnologyAgents from "./catalog/TechnologyAgents.js";
import CustomerSupportAgents from "./catalog/CustomerSupportAgents.js";
import FinanceAndAccountingAgents from "./catalog/FinanceAndAccountingAgents.js";
import DesignAgents from "./catalog/DesignAgents.js";
import LifestyleAndWellnessAgents from "./catalog/LifestyleAndWellnessAgents.js";
import { getIndividualAppBaseUrl } from "../../services/browser/RuntimeEnvironment.js";

const withAppAvatarURL = (character) => ({
  ...character,
  avatarURL: character.avatarURL.replace(
    "https://www.typingmind.com",
    getIndividualAppBaseUrl(),
  ),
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

export const filterAgentsBySearch = (items, text) =>
  (text === ""
    ? items
    : items.filter(
        (item) =>
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      )
  ).filter(
    (item, index, list) =>
      index === list.findIndex((agent) => agent.id === item.id),
  );

export const sortAgentCategories = (items, agentCategories) =>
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

export const sortAgents = (agentsToSort, characterListSortBy) =>
  [...(agentsToSort || [])].sort((left, right) => {
    if (characterListSortBy === "title")
      return left.title.localeCompare(right.title);
    if (characterListSortBy === "createdAt")
      return new Date(right.createdAt) - new Date(left.createdAt);
    if (characterListSortBy === "lastUsedAt")
      return new Date(right.lastUsedAt) - new Date(left.lastUsedAt);
    return 0;
  });
