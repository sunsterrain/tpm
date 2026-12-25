import GeneralPurposeAgents from "../presets/GeneralPurposeAgents.jsx";
import LanguageLearningAgents from "../presets/LanguageLearningAgents.jsx";
import FictionalCharacterAgents from "../presets/FictionalCharacterAgents.jsx";
import CelebrityAgents from "../presets/CelebrityAgents.jsx";
import HistoricalFigureAgents from "../presets/HistoricalFigureAgents.jsx";
import HumanResourcesAgents from "../presets/HumanResourcesAgents.jsx";
import MarketingAgents from "../presets/MarketingAgents.jsx";
import LegalAgents from "../presets/LegalAgents.jsx";
import SalesAgents from "../presets/SalesAgents.jsx";
import TechnologyAgents from "../presets/TechnologyAgents.jsx";
import CustomerSupportAgents from "../presets/CustomerSupportAgents.jsx";
import FinanceAndAccountingAgents from "../presets/FinanceAndAccountingAgents.jsx";
import DesignAgents from "../presets/DesignAgents.jsx";
import LifestyleAndWellnessAgents from "../presets/LifestyleAndWellnessAgents.jsx";
import { getIndividualAppBaseUrl } from "../state/RuntimeEnvironment.jsx";
const withAppAvatarURL = (character) => ({
  ...character,
  avatarURL: character.avatarURL.replace(
    "https://www.typingmind.com",
    getIndividualAppBaseUrl(),
  ),
});
const AGENT_CATEGORY_ORDER = [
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
const UNCATEGORIZED_CATEGORY = "Uncategorized";
const getBuiltInAgents = () =>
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
const filterAgentsBySearch = (items, text) =>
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
const sortAgentCategories = (items, agentCategories) =>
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
const sortAgents = (agentsToSort, characterListSortBy) =>
  [...(agentsToSort || [])].sort((left, right) =>
    characterListSortBy === "title"
      ? left.title.localeCompare(right.title)
      : characterListSortBy === "createdAt"
        ? new Date(right.createdAt) - new Date(left.createdAt)
        : characterListSortBy === "lastUsedAt"
          ? new Date(right.lastUsedAt) - new Date(left.lastUsedAt)
          : 0,
  );
export {
  getBuiltInAgents,
  filterAgentsBySearch,
  UNCATEGORIZED_CATEGORY,
  AGENT_CATEGORY_ORDER,
  sortAgentCategories,
  sortAgents,
};
