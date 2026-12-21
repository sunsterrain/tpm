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
let f = (e) => ({
    ...e,
    avatarURL: e.avatarURL.replace(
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
    .map(f)
    .map((e) => ({
      ...e,
      type: "system",
    }));
const filterAgentsBySearch = (e, t) =>
  ("" === t
    ? e
    : e.filter(
        (e) =>
          e.description?.toLowerCase()?.includes(t.toLowerCase()) ||
          e.title?.toLowerCase()?.includes(t.toLowerCase()),
      )
  ).filter((e, t, a) => t === a.findIndex((t) => t.id === e.id));
const sortAgentCategories = (e, t) =>
  [...e].sort((e, t) => {
    let a = AGENT_CATEGORY_ORDER.indexOf(e.title),
      n = AGENT_CATEGORY_ORDER.indexOf(t.title);
    return -1 === a && -1 === n
      ? e.title.localeCompare(t.title)
      : -1 === a
        ? -1
        : -1 === n
          ? 1
          : a - n;
  });
const sortAgents = (e, t) =>
  [...(e || [])].sort((e, a) =>
    "title" === t
      ? e.title.localeCompare(a.title)
      : "createdAt" === t
        ? new Date(a.createdAt) - new Date(e.createdAt)
        : "lastUsedAt" === t
          ? new Date(a.lastUsedAt) - new Date(e.lastUsedAt)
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
