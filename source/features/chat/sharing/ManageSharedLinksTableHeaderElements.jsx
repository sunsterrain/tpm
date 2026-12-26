import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Text } from "../../../shared/ui/Text.jsx";

export function SortDirectionMark({ active, ascending, ...props }) {
  return (
    <Text
      rounded="base"
      ms="2"
      fixedSize
      className={joinClassNames(
        active
          ? "text-gray-700 bg-gray-100 dark:bg-zinc-800 dark:text-white group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
          : "invisible text-gray-500 group-hover:visible",
        ascending ? "-scale-y-100" : "",
      )}
      {...props}
    />
  );
}
