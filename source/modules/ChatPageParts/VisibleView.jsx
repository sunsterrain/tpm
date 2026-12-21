import { changelogSkeletonRows } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
export function VisibleView({ visible, className }) {
  let joinClassNamesResult = joinClassNames(
    "rounded-full bg-slate-900/[0.08] dark:bg-white/[0.08]",
    visible ? "animate-skeleton-shimmer" : "",
  );
  return (
    <div
      aria-hidden="true"
      className={joinClassNames(
        className,
        "pointer-events-none space-y-0.5 transition-opacity duration-300 motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      {changelogSkeletonRows.map((changelogSkeletonRow) => (
        <div className="px-2.5 py-2" key={changelogSkeletonRow.id}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex h-5 items-center">
                <span
                  className={joinClassNames(joinClassNamesResult, "h-3 w-full")}
                />
              </div>
              <div className="flex h-5 items-center">
                <span
                  className={joinClassNames(
                    joinClassNamesResult,
                    "h-3",
                    changelogSkeletonRow.titleWidth,
                  )}
                />
              </div>
            </div>
            <div className="flex h-5 shrink-0 items-center">
              <span
                className={joinClassNames(joinClassNamesResult, "h-2.5 w-9")}
              />
            </div>
          </div>
          <div className="mt-0.5 flex h-[18px] items-center gap-1.5">
            <span
              className={joinClassNames(
                joinClassNamesResult,
                "h-4 w-12 shrink-0",
              )}
            />
            <span
              className={joinClassNames(
                joinClassNamesResult,
                "h-2",
                changelogSkeletonRow.summaryWidth,
              )}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
