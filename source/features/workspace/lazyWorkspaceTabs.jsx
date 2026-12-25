import dynamic from "next/dynamic";
import { WorkspaceTabSkeleton } from "./WorkspaceTabSkeleton.jsx";

const showSkeletonOf = (tab) =>
  function LoadingTab(loadingProps) {
    return <WorkspaceTabSkeleton {...loadingProps} tab={tab} />;
  };

export const LazyAgents = dynamic(
  () => import("../agents/AgentsPage.jsx").then((module) => module.AgentsApi),
  {
    loading: showSkeletonOf("agents"),
  },
);

export const LazyModels = dynamic(
  () => import("../models/Models.jsx").then((module) => module.ModelsApi),
  {
    loading: showSkeletonOf("models"),
  },
);

export const LazyPlugins = dynamic(
  () => import("../plugins/Plugins.jsx").then((module) => module.PluginsApi),
  {
    loading: showSkeletonOf("plugins"),
  },
);

export const LazyFiles = dynamic(
  () => import("../attachments/Files.jsx").then((module) => module.FilesApi),
  {
    loading: showSkeletonOf("files"),
  },
);

export const LazyMemories = dynamic(
  () => import("../agents/Memories.jsx").then((module) => module.MemoriesApi),
  {
    loading: showSkeletonOf("memories"),
  },
);

export const LazyTeams = dynamic(
  () => import("../organization/Teams.jsx").then((module) => module.TeamsApi),
  {
    loading: showSkeletonOf("teams"),
  },
);

export const LazyTestPanel = dynamic(
  () => import("../plugins/TestPanel.jsx").then((module) => module.TestPanelApi),
  {
    loading: showSkeletonOf("test"),
  },
);

export const LazySettingsPanel = dynamic(
  () => import("../settings/SettingsPanel.jsx").then((module) => module.SettingsPanelApi),
  {
    loading: showSkeletonOf("settings"),
  },
);

export const LazyPromptsPage = dynamic(
  () => import("../prompts/PromptsPage.jsx").then((module) => module.PromptsPageApi),
  {
    loading: showSkeletonOf("prompts"),
  },
);
