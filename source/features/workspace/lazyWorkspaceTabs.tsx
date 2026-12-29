import dynamic from "next/dynamic";
import { WorkspaceTabSkeleton } from "./WorkspaceTabSkeleton.tsx";

const showSkeletonOf = (tab: string) =>
  function LoadingTab(loadingProps: { tab: string; error: Error; pastDelay: boolean }) {
    return <WorkspaceTabSkeleton {...loadingProps} tab={tab} />;
  };

export const LazyAgents = dynamic(
  () => import("../agents/AgentsPage.tsx").then((module) => module.AgentsApi),
  {
    loading: showSkeletonOf("agents") as any,
  },
);

export const LazyModels = dynamic(
  () => import("../models/Models.tsx").then((module) => module.ModelsApi),
  {
    loading: showSkeletonOf("models") as any,
  },
);

export const LazyPlugins = dynamic(
  () => import("../plugins/Plugins.tsx").then((module) => module.PluginsApi),
  {
    loading: showSkeletonOf("plugins") as any,
  },
);

export const LazyFiles = dynamic(
  () => import("../attachments/Files.tsx").then((module) => module.FilesApi),
  {
    loading: showSkeletonOf("files") as any,
  },
);

export const LazyMemories = dynamic(
  () => import("../agents/Memories.tsx").then((module) => module.MemoriesApi),
  {
    loading: showSkeletonOf("memories") as any,
  },
);

export const LazyTeams = dynamic(
  () => import("../organization/Teams.tsx").then((module) => module.TeamsApi),
  {
    loading: showSkeletonOf("teams") as any,
  },
);

export const LazyTestPanel = dynamic(
  () => import("../plugins/TestPanel.tsx").then((module) => module.TestPanelApi),
  {
    loading: showSkeletonOf("test") as any,
  },
);

export const LazySettingsPanel: any = dynamic(
  () => import("../settings/SettingsPanel.tsx").then((module) => module.SettingsPanelApi),
  {
    loading: showSkeletonOf("settings") as any,
  },
);

export const LazyPromptsPage = dynamic(
  () => import("../prompts/PromptsPage.tsx").then((module) => module.PromptsPageApi),
  {
    loading: showSkeletonOf("prompts") as any,
  },
);
