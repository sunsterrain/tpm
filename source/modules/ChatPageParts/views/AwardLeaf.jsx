import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
export function AwardLeaf({ mirrored }) {
  return (
    <img
      src="/assets/marketing/award-leaf.webp"
      alt={""}
      aria-hidden="true"
      className={joinClassNames(
        mirrored ? "scale-x-[-1]" : "",
        "h-8 sm:h-9 aspect-[653/1037] shrink-0 dark:invert",
      )}
    />
  );
}
