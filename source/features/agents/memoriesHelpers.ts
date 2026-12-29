import { GlobeIcon } from "../../shared/icons/GlobeIcon.tsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";
import { FolderFilledIcon } from "../../shared/icons/FolderFilledIcon.tsx";
import { i18n } from "@lingui/core";

export const MEMORY_SCOPE_GLOBAL = "global";
export const MEMORY_SCOPE_AGENT = "agent";
export const MEMORY_SCOPE_PROJECT = "project";
export const memoryScopeStyles: Record<string, any> = {
  global: {
    Icon: GlobeIcon,
    className: "bg-green-50 text-green-500 dark:bg-green-500/10",
  },
  agent: {
    Icon: ChatbotIcon,
    className: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
  project: {
    Icon: FolderFilledIcon,
    className: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
};

export const getMemoryScopeLabel = (scope: any) => {
  if (scope === "global")
    return i18n._({
      id: "2GT3Hf" /* Global */,
    });
  if (scope === "agent")
    return i18n._({
      id: "iEQQyu" /* Agent */,
    });
  if (scope === "project")
    return i18n._({
      id: "e0NrBM" /* Project */,
    });
  return scope;
};
