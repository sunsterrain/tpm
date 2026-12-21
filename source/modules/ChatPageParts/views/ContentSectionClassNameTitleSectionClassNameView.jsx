import { joinClassNames } from "../../ChatUtilities.jsx";
export function ContentSectionClassNameTitleSectionClassNameView({
  title: title2,
  className,
  contentSectionClassName,
  titleSectionClassName,
  titleClassName,
  description,
  children,
}) {
  return (
    <div
      className={joinClassNames(
        className,
        "relative bg-white rounded-[23px] group overflow-hidden border border-slate-300 hover:shadow-lg transition-all",
      )}
    >
      <div className="relative z-10 h-full flex flex-col bg-white rounded-2xl ">
        <div className={joinClassNames(contentSectionClassName, "flex-1")}>
          {children}
        </div>
        <div
          className={joinClassNames(
            titleSectionClassName,
            "flex flex-col gap-1 p-4",
          )}
        >
          <div
            className={joinClassNames(
              titleClassName || "text-lg sm:text-xl",
              "text-start font-medium",
            )}
          >
            {title2}
          </div>
          <p className="text-start text-sm text-slate-700">{description}</p>
        </div>
      </div>
    </div>
  );
}
