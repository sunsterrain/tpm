import { joinClassNames } from "../../ChatUtilities.jsx";
export function FeatureGrid({ children, className }) {
  return (
    <div
      className={joinClassNames(
        className,
        "grid max-w-6xl mx-auto w-full auto-rows-[23rem] grid-cols-1 @[1000px]:grid-cols-3 @[600px]:grid-cols-2 gap-3",
      )}
    >
      {children}
    </div>
  );
}
