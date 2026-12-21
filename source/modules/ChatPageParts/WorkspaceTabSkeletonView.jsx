import {
  DynamicImportReloadButtonView,
  skeletonBlockClasses,
} from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { WorkspaceTabSkeleton } from "../components/layout/WorkspaceTabSkeleton.jsx";
import { Row3 } from "../components/layout/Row.jsx";
export function WorkspaceTabSkeletonView({ tab, error, pastDelay }) {
  if (error)
    return (
      <DynamicImportReloadButtonView error={error} pastDelay={pastDelay} />
    );
  if (!pastDelay) return null;
  let value = ["agents", "prompts", "plugins"].includes(tab),
    value2 = ["settings", "test"].includes(tab),
    matches = "teams" === tab;
  return (
    <WorkspaceTabSkeleton aria-busy="true">
      <div
        aria-hidden="true"
        className={`space-y-6 motion-safe:animate-pulse ${value2 ? "max-w-4xl" : ""}`}
      >
        <div
          className={
            matches
              ? "mx-auto flex max-w-xl flex-col items-center gap-4 py-8"
              : "flex flex-wrap items-start justify-between gap-4"
          }
        >
          <div
            className={`w-full max-w-md space-y-3 ${matches ? "flex flex-col items-center" : ""}`}
          >
            <div className={`${skeletonBlockClasses} h-8 w-40`} />
            <div className={`${skeletonBlockClasses} h-3 w-full`} />
          </div>
          <div className={`${skeletonBlockClasses} h-9 w-28 shrink-0`} />
        </div>
        {matches ? (
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                className="space-y-5 rounded-xl border border-slate-200 p-6 dark:border-white/10"
                key={item}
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
                  {[0, 1, 2, 3, 4, 5].map((item) => (
                    <Row3 key={item}>
                      <div
                        className={`${skeletonBlockClasses} h-8 w-8 shrink-0 rounded-full`}
                      />
                      <div className={`${skeletonBlockClasses} h-3 w-28`} />
                    </Row3>
                  ))}
                </div>
              ) : null}
              <div
                className={`min-w-0 flex-1 ${value ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" : "space-y-3"}`}
              >
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <div
                    className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 dark:border-white/10"
                    key={item}
                  >
                    {value2 ? null : (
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
                      {value ? (
                        <div
                          className={`${skeletonBlockClasses} h-2.5 w-3/4`}
                        />
                      ) : null}
                    </div>
                    {value2 ? (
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
    </WorkspaceTabSkeleton>
  );
}
