import { changelogSkeletonRows } from "../../workspace/changelogSkeletonRows.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MessageSkeleton({ visible, className }: { visible: boolean; className: string }) {
  const combinedClassName = joinClassNames(
    "rounded-full bg-slate-900/[0.08] dark:bg-white/[0.08]",
    visible ? "animate-skeleton-shimmer" : "",
  );
  return (
    <div
      className={`space-y-0.5 transition-opacity pointer-events-none duration-300 ${visible ? "opacity-100" : "opacity-0"} ${joinClassNames("motion-reduce:transition-none", className) ?? ""}`}
      aria-hidden="true"
    >
      {changelogSkeletonRows.map((changelogSkeletonRow) => (
        <div className="px-2.5 py-2" key={changelogSkeletonRow.id}>
          <div className="flex justify-between items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center h-5">
                <span className={`w-full h-3 ${combinedClassName ?? ""}`} />
              </div>
              <div className="flex items-center h-5">
                <span
                  className={`h-3 ${joinClassNames(combinedClassName, changelogSkeletonRow.titleWidth) ?? ""}`}
                />
              </div>
            </div>
            <div className="flex items-center h-5 shrink-0">
              <span className={`h-2.5 w-9 ${combinedClassName ?? ""}`} />
            </div>
          </div>
          <div className="flex items-center mt-0.5 h-[18px] gap-1.5">
            <span className={`shrink-0 w-12 h-4 ${combinedClassName ?? ""}`} />
            <span
              className={`h-2 ${joinClassNames(combinedClassName, changelogSkeletonRow.summaryWidth) ?? ""}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
