import {
  DynamicImportReloadButtonView,
  skeletonBlockClasses,
} from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function WorkspaceTabSkeletonView({ tab, error, pastDelay }) {
  if (error)
    return (
      <DynamicImportReloadButtonView error={error} pastDelay={pastDelay} />
    );
  if (!pastDelay) return null;
  let a = ["agents", "prompts", "plugins"].includes(tab),
    n = ["settings", "test"].includes(tab),
    i = "teams" === tab;
  return (
    <div
      aria-busy="true"
      data-element-id="workspace-tab-skeleton"
      className="h-full w-full overflow-hidden p-6"
    >
      <div
        aria-hidden="true"
        className={`space-y-6 motion-safe:animate-pulse ${n ? "max-w-4xl" : ""}`}
      >
        <div
          className={
            i
              ? "mx-auto flex max-w-xl flex-col items-center gap-4 py-8"
              : "flex flex-wrap items-start justify-between gap-4"
          }
        >
          <div
            className={`w-full max-w-md space-y-3 ${i ? "flex flex-col items-center" : ""}`}
          >
            <div className={`${skeletonBlockClasses} h-8 w-40`} />
            <div className={`${skeletonBlockClasses} h-3 w-full`} />
          </div>
          <div className={`${skeletonBlockClasses} h-9 w-28 shrink-0`} />
        </div>
        {i ? (
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((e) => (
              <div
                className="space-y-5 rounded-xl border border-slate-200 p-6 dark:border-white/10"
                key={e}
              >
                <div className={`${skeletonBlockClasses} h-10 w-10`} />
                <div className={`${skeletonBlockClasses} h-4 w-3/4`} />
                <div className={`${skeletonBlockClasses} h-3 w-full`} />
                <div className={`${skeletonBlockClasses} h-3 w-2/3`} />
              </div>
            ))}
          </div>
        ) : (
          <ReactJsxRuntime.Fragment>
            <div className="flex gap-3">
              <div className={`${skeletonBlockClasses} h-9 w-full max-w-sm`} />
              <div className={`${skeletonBlockClasses} h-9 w-20 shrink-0`} />
            </div>
            <div className="flex gap-6">
              {"models" === tab ? (
                <div className="hidden w-60 shrink-0 space-y-5 lg:block">
                  {[0, 1, 2, 3, 4, 5].map((e) => (
                    <div className="flex items-center gap-3" key={e}>
                      <div
                        className={`${skeletonBlockClasses} h-8 w-8 shrink-0 rounded-full`}
                      />
                      <div className={`${skeletonBlockClasses} h-3 w-28`} />
                    </div>
                  ))}
                </div>
              ) : null}
              <div
                className={`min-w-0 flex-1 ${a ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" : "space-y-3"}`}
              >
                {[0, 1, 2, 3, 4, 5].map((e) => (
                  <div
                    className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 dark:border-white/10"
                    key={e}
                  >
                    {n ? null : (
                      <div
                        className={`${skeletonBlockClasses} h-10 w-10 shrink-0 rounded-lg`}
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-3 py-1">
                      <div
                        className={`${skeletonBlockClasses} h-3 w-2/3 max-w-48`}
                      />
                      <div
                        className={`${skeletonBlockClasses} h-2.5 w-full max-w-sm`}
                      />
                      {a ? (
                        <div
                          className={`${skeletonBlockClasses} h-2.5 w-3/4`}
                        />
                      ) : null}
                    </div>
                    {n ? (
                      <div
                        className={`${skeletonBlockClasses} h-6 w-10 shrink-0 rounded-full`}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </ReactJsxRuntime.Fragment>
        )}
      </div>
    </div>
  );
}
