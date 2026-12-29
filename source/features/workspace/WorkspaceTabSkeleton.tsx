import type { ComponentProps } from "react";

import { DynamicImportReloadButton } from "./DynamicImportReloadButton.tsx";

interface WorkspaceTabSkeletonProps {
  tab: string;
  error: Error;
  pastDelay: boolean;
}

export function WorkspaceTabSkeleton({ tab, error, pastDelay }: WorkspaceTabSkeletonProps) {
  if (error) return <DynamicImportReloadButton error={error} pastDelay={pastDelay} />;
  if (!pastDelay) return null;
  const isGridTab = ["agents", "prompts", "plugins"].includes(tab);
  const isFormTab = ["settings", "test"].includes(tab);
  const isTeamsTab = tab === "teams";
  return (
    <div
      className="h-full w-full overflow-hidden p-6"
      aria-busy="true"
      data-element-id="workspace-tab-skeleton"
    >
      <div
        aria-hidden="true"
        className={`space-y-6 motion-safe:animate-pulse ${isFormTab ? "max-w-4xl" : ""}`}
      >
        <TabSkeletonHeader isTeamsTab={isTeamsTab}>
          <div
            className={`space-y-3 w-full max-w-md ${isTeamsTab ? "flex flex-col" : ""} ${isTeamsTab ? "items-center" : ""}`}
          >
            <div className="bg-slate-200/70 dark:bg-white/10 rounded-md h-8 w-40" />
            <div className="bg-slate-200/70 dark:bg-white/10 w-full rounded-md h-3" />
          </div>
          <div className="bg-slate-200/70 dark:bg-white/10 shrink-0 rounded-md h-9 w-28" />
        </TabSkeletonHeader>
        {isTeamsTab ? (
          <div className="grid sm:grid-cols-3 gap-4 mx-auto max-w-4xl">
            {[0, 1, 2].map((item) => (
              <div
                className="space-y-5 rounded-xl border border-slate-200 p-6 dark:border-white/10"
                key={item}
              >
                <div className="bg-slate-200/70 dark:bg-white/10 h-10 w-10 rounded-md" />
                <div className="bg-slate-200/70 dark:bg-white/10 rounded-md h-4 w-3/4" />
                <div className="bg-slate-200/70 dark:bg-white/10 w-full rounded-md h-3" />
                <div className="bg-slate-200/70 dark:bg-white/10 rounded-md h-3 w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="flex gap-3">
              <div className="bg-slate-200/70 dark:bg-white/10 w-full rounded-md max-w-sm h-9" />
              <div className="bg-slate-200/70 dark:bg-white/10 shrink-0 rounded-md h-9 w-20" />
            </div>
            <div className="flex gap-6">
              {tab === "models" ? (
                <div className="hidden w-60 shrink-0 space-y-5 lg:block">
                  {[0, 1, 2, 3, 4, 5].map((item) => (
                    <div className="flex items-center gap-3" key={item}>
                      <div className="bg-slate-200/70 dark:bg-white/10 h-8 w-8 shrink-0 rounded-full rounded-md" />
                      <div className="bg-slate-200/70 dark:bg-white/10 rounded-md h-3 w-28" />
                    </div>
                  ))}
                </div>
              ) : null}
              <TabSkeletonItems isGridTab={isGridTab}>
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <SkeletonListRow key={item}>
                    {isFormTab ? null : (
                      <div className="bg-slate-200/70 dark:bg-white/10 h-10 w-10 shrink-0 rounded-lg rounded-md" />
                    )}
                    <div className="min-w-0 flex-1 space-y-3 py-1">
                      <div className="bg-slate-200/70 dark:bg-white/10 rounded-md max-w-48 h-3 w-2/3" />
                      <div className="bg-slate-200/70 dark:bg-white/10 w-full rounded-md max-w-sm h-2.5" />
                      {isGridTab ? (
                        <div className="bg-slate-200/70 dark:bg-white/10 rounded-md h-2.5 w-3/4" />
                      ) : null}
                    </div>
                    {isFormTab ? (
                      <div className="bg-slate-200/70 dark:bg-white/10 shrink-0 rounded-full h-6 w-10 rounded-md" />
                    ) : null}
                  </SkeletonListRow>
                ))}
              </TabSkeletonItems>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SkeletonListRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 dark:border-white/10"
      {...props}
    />
  );
}

function TabSkeletonHeader({
  isTeamsTab,
  ...props
}: Omit<ComponentProps<"div">, "isTeamsTab"> & { isTeamsTab: boolean }) {
  return (
    <div
      className={
        isTeamsTab
          ? "mx-auto flex max-w-xl flex-col items-center gap-4 py-8"
          : "flex flex-wrap items-start justify-between gap-4"
      }
      {...props}
    />
  );
}

function TabSkeletonItems({
  isGridTab,
  ...props
}: Omit<ComponentProps<"div">, "isGridTab"> & { isGridTab: boolean }) {
  return (
    <div
      className={`flex-1 min-w-0 ${isGridTab ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" : "space-y-3"}`}
      {...props}
    />
  );
}
