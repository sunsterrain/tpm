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
let helper = (value) => ({
    ...value,
    avatarURL: value.avatarURL.replace(
      "https://www.typingmind.com",
      getIndividualAppBaseUrl(),
    ),
  }),
  AGENT_CATEGORY_ORDER = [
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
    .map(helper)
    .map((item) => ({
      ...item,
      type: "system",
    }));
const filterAgentsBySearch = (items, text) =>
  ("" === text
    ? items
    : items.filter(
        (item) =>
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      )
  ).filter(
    (item, index, list) =>
      index === list.findIndex((item2) => item2.id === item.id),
  );
const sortAgentCategories = (items, value) =>
  [...items].sort((left, right) => {
    let index = AGENT_CATEGORY_ORDER.indexOf(left.title),
      index2 = AGENT_CATEGORY_ORDER.indexOf(right.title);
    return -1 === index && -1 === index2
      ? left.title.localeCompare(right.title)
      : -1 === index
        ? -1
        : -1 === index2
          ? 1
          : index - index2;
  });
const sortAgents = (value, value2) =>
  [...(value || [])].sort((left, right) =>
    "title" === value2
      ? left.title.localeCompare(right.title)
      : "createdAt" === value2
        ? new Date(right.createdAt) - new Date(left.createdAt)
        : "lastUsedAt" === value2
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
