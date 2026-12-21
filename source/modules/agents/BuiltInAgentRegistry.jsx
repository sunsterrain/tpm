import { GeneralPurposeAgentsApi as GeneralPurposeAgentsApiImport } from "../presets/GeneralPurposeAgents.jsx";
import { LanguageLearningAgentsApi as LanguageLearningAgentsApiImport } from "../presets/LanguageLearningAgents.jsx";
import { FictionalCharacterAgentsApi as FictionalCharacterAgentsApiImport } from "../presets/FictionalCharacterAgents.jsx";
import { CelebrityAgentsApi as CelebrityAgentsApiImport } from "../presets/CelebrityAgents.jsx";
import { HistoricalFigureAgentsApi as HistoricalFigureAgentsApiImport } from "../presets/HistoricalFigureAgents.jsx";
import { HumanResourcesAgentsApi as HumanResourcesAgentsApiImport } from "../presets/HumanResourcesAgents.jsx";
import { MarketingAgentsApi as MarketingAgentsApiImport } from "../presets/MarketingAgents.jsx";
import { LegalAgentsApi as LegalAgentsApiImport } from "../presets/LegalAgents.jsx";
import { SalesAgentsApi as SalesAgentsApiImport } from "../presets/SalesAgents.jsx";
import { TechnologyAgentsApi as TechnologyAgentsApiImport } from "../presets/TechnologyAgents.jsx";
import { CustomerSupportAgentsApi as CustomerSupportAgentsApiImport } from "../presets/CustomerSupportAgents.jsx";
import { FinanceAndAccountingAgentsApi as FinanceAndAccountingAgentsApiImport } from "../presets/FinanceAndAccountingAgents.jsx";
import { DesignAgentsApi as DesignAgentsApiImport } from "../presets/DesignAgents.jsx";
import { LifestyleAndWellnessAgentsApi as LifestyleAndWellnessAgentsApiImport } from "../presets/LifestyleAndWellnessAgents.jsx";
import { RuntimeEnvironmentApi as RuntimeEnvironmentApiImport } from "../state/RuntimeEnvironment.jsx";
let BuiltInAgentRegistryApi;
var GeneralPurposeAgentsApi = GeneralPurposeAgentsApiImport,
  LanguageLearningAgentsApi = LanguageLearningAgentsApiImport,
  FictionalCharacterAgentsApi = FictionalCharacterAgentsApiImport,
  CelebrityAgentsApi = CelebrityAgentsApiImport,
  HistoricalFigureAgentsApi = HistoricalFigureAgentsApiImport,
  HumanResourcesAgentsApi = HumanResourcesAgentsApiImport,
  MarketingAgentsApi = MarketingAgentsApiImport,
  LegalAgentsApi = LegalAgentsApiImport,
  SalesAgentsApi = SalesAgentsApiImport,
  TechnologyAgentsApi = TechnologyAgentsApiImport,
  CustomerSupportAgentsApi = CustomerSupportAgentsApiImport,
  FinanceAndAccountingAgentsApi = FinanceAndAccountingAgentsApiImport,
  DesignAgentsApi = DesignAgentsApiImport,
  LifestyleAndWellnessAgentsApi = LifestyleAndWellnessAgentsApiImport,
  RuntimeEnvironmentApi = RuntimeEnvironmentApiImport;
let f = e => ({
    ...e,
    avatarURL: e.avatarURL.replace("https://www.typingmind.com", (0, RuntimeEnvironmentApi.x)())
  }),
  y = ["Tech", "Design", "Marketing", "Sales", "Finance and Accounting", "Legal", "Customer Support", "Human Resources", "Language Learning", "Entertainment"];
BuiltInAgentRegistryApi = {
  L: y,
  d: "Uncategorized",
  K: () => [...HumanResourcesAgentsApi.default, ...MarketingAgentsApi.default, ...LegalAgentsApi.default, ...SalesAgentsApi.default, ...TechnologyAgentsApi.default, ...CustomerSupportAgentsApi.default, ...FinanceAndAccountingAgentsApi.default, ...DesignAgentsApi.default, ...FictionalCharacterAgentsApi.default, ...CelebrityAgentsApi.default, ...HistoricalFigureAgentsApi.default, ...LanguageLearningAgentsApi.default, ...LifestyleAndWellnessAgentsApi.default, ...GeneralPurposeAgentsApi.default].map(f).map(e => ({
    ...e,
    type: "system"
  })),
  D: (e, t) => ("" === t ? e : e.filter(e => e.description?.toLowerCase()?.includes(t.toLowerCase()) || e.title?.toLowerCase()?.includes(t.toLowerCase()))).filter((e, t, a) => t === a.findIndex(t => t.id === e.id)),
  h: (e, t) => [...e].sort((e, t) => {
    let a = y.indexOf(e.title),
      n = y.indexOf(t.title);
    return -1 === a && -1 === n ? e.title.localeCompare(t.title) : -1 === a ? -1 : -1 === n ? 1 : a - n;
  }),
  e: (e, t) => [...(e || [])].sort((e, a) => "title" === t ? e.title.localeCompare(a.title) : "createdAt" === t ? new Date(a.createdAt) - new Date(e.createdAt) : "lastUsedAt" === t ? new Date(a.lastUsedAt) - new Date(e.lastUsedAt) : 0)
};
export { BuiltInAgentRegistryApi };
